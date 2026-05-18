'use client';

import React, { useState, useEffect } from 'react';
import { Slider } from '@/components/ui/slider';

export default function MatrixMultiplyAnimator() {
  const [animationPhase, setAnimationPhase] = useState(0);
  const [speed, setSpeed] = useState(1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentRow, setCurrentRow] = useState(0);
  const [currentCol, setCurrentCol] = useState(0);
  const [currentK, setCurrentK] = useState(0);
  const [showFormula, setShowFormula] = useState<'expectation' | 'variance'>('variance');

  const M = 2;
  const D = 3;

  // 鐢熸垚绀轰緥鐭╅樀鏁版嵁
  const matrixA = showFormula === 'variance' 
    ? Array(M).fill(0).map((_, i) => Array(D).fill(0).map((_, j) => ((i + j) % 3 - 1).toFixed(1)))
    : Array(M).fill(0).map((_, i) => Array(D).fill(0).map((_, j) => ((i + j + 1) % 3 - 1).toFixed(1)));
  
  const matrixB = Array(D).fill(0).map((_, i) => Array(D).fill(0).map((_, j) => (i === j ? '1.0' : '0.5')));
  const matrixC = Array(D).fill(0).map((_, i) => Array(M).fill(0).map((_, j) => ((i - j) % 3 * 0.5).toFixed(1)));

  const resultMatrix = Array(M).fill(0).map(() => Array(M).fill('0.0'));

  useEffect(() => {
    if (!isPlaying) return;
    
    const timer = setInterval(() => {
      setCurrentK(k => {
        if (k < D - 1) return k + 1;
        
        setCurrentCol(c => {
          if (c < M - 1) {
            setCurrentK(0);
            return c + 1;
          }
          
          setCurrentRow(r => {
            if (r < M - 1) {
              setCurrentK(0);
              setCurrentCol(0);
              return r + 1;
            }
            
            setAnimationPhase(p => (p + 1) % 4);
            setCurrentK(0);
            setCurrentCol(0);
            return 0;
          });
          
          return 0;
        });
        
        return 0;
      });
    }, 800 / speed);

    return () => clearInterval(timer);
  }, [isPlaying, speed, D, M]);

  const renderMatrixGrid = (
    matrix: string[][], 
    highlightRow?: number, 
    highlightCol?: number,
    label?: string,
    color?: string
  ) => {
    const rows = matrix.length;
    const cols = matrix[0].length;
    
    return (
      <div className="inline-block">
        {label && (
          <div className={`text-center font-bold text-sm mb-1 ${color || 'text-slate-700'}`}>
            {label}
          </div>
        )}
        <div className="inline-grid gap-0.5 bg-slate-300 p-1 rounded">
          {matrix.map((row, i) => (
            <div key={i} className="flex gap-0.5">
              {row.map((val, j) => (
                <div
                  key={j}
                  className={`
                    w-12 h-12 flex items-center justify-center text-xs font-mono transition-all duration-300
                    ${highlightRow === i && highlightCol === j 
                      ? 'bg-yellow-300 text-black font-bold scale-110 shadow-lg ring-2 ring-yellow-500' 
                      : highlightRow === i || highlightCol === j
                      ? 'bg-blue-200 text-blue-900'
                      : 'bg-white text-slate-600'}
                  `}
                >
                  {val}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderVarianceAnimation = () => {
    const phases = [
      {
        title: '绗?姝ワ細鍑嗗鐭╅樀',
        description: `鎴戜滑瑕佽绠?危_纬纬 - 危_纬蠂 @ 危_蠂蠂鈦宦?@ 危_蠂纬`,
        content: (
          <div className="flex items-center justify-center gap-4 flex-wrap">
            {renderMatrixGrid(matrixA, undefined, undefined, '危_纬蠂', 'text-yellow-700')}
            <span className="text-2xl">@</span>
            {renderMatrixGrid(matrixB, undefined, undefined, '危_蠂蠂鈦宦?, 'text-blue-700')}
            <span className="text-2xl">@</span>
            {renderMatrixGrid(matrixC, undefined, undefined, '危_蠂纬', 'text-yellow-700')}
          </div>
        )
      },
      {
        title: '绗?姝ワ細绗竴娆＄煩闃典箻娉?危_纬蠂 @ 危_蠂蠂鈦宦?,
        description: `璁＄畻浣嶇疆[${currentRow}, ${currentCol}]锛氱${currentRow + 1}琛?脳 绗?{currentCol + 1}鍒楃殑绗?{currentK + 1}涓厓绱燻,
        content: (
          <div className="space-y-4">
            <div className="flex items-center justify-center gap-4">
              {renderMatrixGrid(matrixA, currentRow, undefined, '危_纬蠂 (鍙栬)', 'text-yellow-700')}
              <span className="text-2xl">@</span>
              {renderMatrixGrid(matrixB, undefined, currentCol, '危_蠂蠂鈦宦?(鍙栧垪)', 'text-blue-700')}
            </div>
            
            {/* 杩愮畻杞ㄨ抗 */}
            <div className="bg-purple-50 rounded-lg p-4 border-2 border-purple-300">
              <div className="font-mono text-sm space-y-1">
                <div className="font-bold text-purple-800 mb-2">
                  璁＄畻杩囩▼锛氳{currentRow + 1} 鐐逛箻 鍒梴currentCol + 1}
                </div>
                {Array(D).fill(0).map((_, k) => (
                  <div 
                    key={k}
                    className={`flex items-center gap-2 transition-all ${
                      k === currentK ? 'text-purple-900 font-bold scale-105' : 'text-slate-600'
                    }`}
                  >
                    <span className={`inline-block w-16 text-center px-2 py-1 rounded ${
                      k === currentK ? 'bg-yellow-200' : 'bg-slate-100'
                    }`}>
                      {matrixA[currentRow][k]}
                    </span>
                    <span>脳</span>
                    <span className={`inline-block w-16 text-center px-2 py-1 rounded ${
                      k === currentK ? 'bg-blue-200' : 'bg-slate-100'
                    }`}>
                      {matrixB[k][currentCol]}
                    </span>
                    {k < currentK && <span className="text-green-600">鉁?/span>}
                    {k === currentK && <span className="text-orange-600 animate-pulse">鈫?/span>}
                  </div>
                ))}
                <div className="border-t pt-2 mt-2 font-bold text-green-700">
                  {currentK === D - 1 ? '姹傚拰瀹屾垚锛? : `宸插畬鎴?${currentK + 1}/${D} 椤筦}
                </div>
              </div>
            </div>
          </div>
        )
      },
      {
        title: '绗?姝ワ細绗簩娆＄煩闃典箻娉?(temp) @ 危_蠂纬',
        description: '缁х画涔樹互 危_蠂纬',
        content: (
          <div className="flex items-center justify-center gap-4">
            <div className="text-sm text-slate-600">
              (宸茬粡璁＄畻寰楀埌鐨勪腑闂寸粨鏋?
            </div>
            <span className="text-2xl">@</span>
            {renderMatrixGrid(matrixC, currentRow, currentCol, '危_蠂纬', 'text-yellow-700')}
          </div>
        )
      },
      {
        title: '绗?姝ワ細鐭╅樀鍑忔硶 危_纬纬 - (缁撴灉)',
        description: '浠庡師鏂瑰樊鐭╅樀涓噺鍘诲垰鎵嶇殑缁撴灉',
        content: (
          <div className="flex items-center justify-center gap-4">
            <div className="inline-block">
              <div className="text-center font-bold text-sm mb-1 text-green-700">危_纬纬</div>
              <div className="inline-grid gap-0.5 bg-slate-300 p-1 rounded">
                {Array(M).fill(0).map((_, i) => (
                  <div key={i} className="flex gap-0.5">
                    {Array(M).fill(0).map((_, j) => (
                      <div
                        key={j}
                        className={`w-12 h-12 flex items-center justify-center text-xs font-mono transition-all
                          ${i === currentRow && j === currentCol 
                            ? 'bg-green-300 font-bold scale-110' 
                            : 'bg-white text-slate-600'}`}
                      >
                        {(i === j ? '1.0' : '0.3')}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
            
            <span className="text-3xl text-red-600">-</span>
            
            <div className="inline-block">
              <div className="text-center font-bold text-sm mb-1 text-purple-700">(璁＄畻缁撴灉)</div>
              <div className="inline-grid gap-0.5 bg-slate-300 p-1 rounded">
                {Array(M).fill(0).map((_, i) => (
                  <div key={i} className="flex gap-0.5">
                    {Array(M).fill(0).map((_, j) => (
                      <div
                        key={j}
                        className={`w-12 h-12 flex items-center justify-center text-xs font-mono
                          ${i === currentRow && j === currentCol 
                            ? 'bg-purple-300 font-bold scale-110' 
                            : 'bg-white text-slate-600'}`}
                      >
                        0.5
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            <span className="text-3xl">=</span>
            
            <div className="inline-block">
              <div className="text-center font-bold text-sm mb-1 text-indigo-700">危_纬|蠂=x</div>
              <div className="inline-grid gap-0.5 bg-slate-300 p-1 rounded">
                {Array(M).fill(0).map((_, i) => (
                  <div key={i} className="flex gap-0.5">
                    {Array(M).fill(0).map((_, j) => (
                      <div
                        key={j}
                        className={`w-12 h-12 flex items-center justify-center text-xs font-mono
                          ${i === currentRow && j === currentCol 
                            ? 'bg-indigo-400 text-white font-bold scale-110 shadow-lg' 
                            : 'bg-slate-100 text-slate-600'}`}
                      >
                        {(i === j ? '0.5' : '-0.2')}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )
      }
    ];

    return phases[animationPhase];
  };

  const currentPhase = renderVarianceAnimation();

  return (
    <div className="w-full bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-6 border-2 border-indigo-300">
      <div className="text-center mb-6">
        <h3 className="text-xl font-bold text-indigo-800 mb-2">馃幀 鐭╅樀杩愮畻鍔ㄧ敾锛氭牸瀛愮骇鍒?/h3>
        <p className="text-sm text-indigo-600">瑙傜湅鐭╅樀鍏冪礌濡備綍閫愪釜鍙備笌杩愮畻</p>
      </div>

      {/* 鎺у埗闈㈡澘 */}
      <div className="bg-white rounded-xl p-4 mb-6 shadow-sm">
        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="text-sm font-bold text-indigo-700 mb-2 block">
              鍔ㄧ敾閫熷害: {speed}x
            </label>
            <Slider
              value={[speed]}
              onValueChange={(val) => setSpeed(val[0])}
              min={0.5}
              max={3}
              step={0.5}
              className="mb-2"
            />
          </div>
          <div>
            <label className="text-sm font-bold text-indigo-700 mb-2 block">
              褰撳墠闃舵: {animationPhase + 1}/4
            </label>
            <div className="flex gap-1">
              {[0, 1, 2, 3].map(i => (
                <div 
                  key={i}
                  className={`flex-1 h-2 rounded ${
                    i === animationPhase ? 'bg-indigo-500' : i < animationPhase ? 'bg-green-500' : 'bg-slate-300'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="flex gap-2 flex-wrap">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${
              isPlaying
                ? 'bg-red-500 text-white hover:bg-red-600'
                : 'bg-blue-500 text-white hover:bg-blue-600'
            }`}
          >
            {isPlaying ? '鈴?鏆傚仠' : '鈻?鎾斁'}
          </button>
          <button
            onClick={() => {
              setAnimationPhase(p => Math.max(0, p - 1));
              setCurrentRow(0);
              setCurrentCol(0);
              setCurrentK(0);
            }}
            className="px-4 py-2 rounded-lg text-sm font-medium bg-slate-200 text-slate-700 hover:bg-slate-300"
          >
            鈫?涓婁竴闃舵
          </button>
          <button
            onClick={() => {
              setAnimationPhase(p => Math.min(3, p + 1));
              setCurrentRow(0);
              setCurrentCol(0);
              setCurrentK(0);
            }}
            className="px-4 py-2 rounded-lg text-sm font-medium bg-slate-200 text-slate-700 hover:bg-slate-300"
          >
            涓嬩竴闃舵 鈫?
          </button>
          <button
            onClick={() => {
              setAnimationPhase(0);
              setCurrentRow(0);
              setCurrentCol(0);
              setCurrentK(0);
              setIsPlaying(false);
            }}
            className="px-4 py-2 rounded-lg text-sm font-medium bg-slate-200 text-slate-700 hover:bg-slate-300"
          >
            馃攧 閲嶇疆
          </button>
        </div>
      </div>

      {/* 鍔ㄧ敾灞曠ず鍖?*/}
      <div className="bg-white rounded-xl p-6 shadow-sm min-h-[400px]">
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-purple-500 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold">
            {animationPhase + 1}
          </div>
          <div>
            <div className="font-bold text-lg text-purple-800">{currentPhase.title}</div>
            <div className="text-sm text-purple-600">{currentPhase.description}</div>
          </div>
        </div>
        
        <div className="mt-6">
          {currentPhase.content}
        </div>
      </div>

      {/* 鍥句緥 */}
      <div className="mt-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-4">
        <div className="font-bold text-sm text-slate-700 mb-2">馃帹 棰滆壊璇存槑锛?/div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-yellow-300 rounded border-2 border-yellow-500"></div>
            <span>褰撳墠璁＄畻鍏冪礌</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-blue-200 rounded"></div>
            <span>鍙備笌杩愮畻鐨勮/鍒?/span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-green-300 rounded"></div>
            <span>鍘熷鐭╅樀</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-indigo-400 rounded"></div>
            <span>鏈€缁堢粨鏋?/span>
          </div>
        </div>
      </div>

      {/* 浣跨敤鎻愮ず */}
      <div className="mt-6 bg-indigo-50 border-l-4 border-indigo-400 rounded-r-lg p-3">
        <div className="text-xs text-indigo-700">
          <strong>馃挕 瑙傚療瑕佺偣锛?/strong><br/>
          鈥?绗?姝ュ睍绀虹煩闃典箻娉曪細琛屽厓绱犆楀垪鍏冪礌锛岄€愰」绱姞<br/>
          鈥?榛勮壊楂樹寒鏄剧ず褰撳墠姝ｅ湪璁＄畻鐨勫厓绱犲<br/>
          鈥?绗?姝ュ睍绀虹煩闃靛噺娉曪細瀵瑰簲浣嶇疆鍏冪礌鐩稿噺<br/>
          鈥?鐪嬪埌鏍煎瓙濡備綍涓€涓釜鍙備笌杩愮畻锛屾渶缁堝緱鍒扮粨鏋?
        </div>
      </div>
    </div>
  );
}
