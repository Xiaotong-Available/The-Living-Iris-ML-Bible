'use client';

import React, { useState } from 'react';
import { Slider } from '@/components/ui/slider';

export default function MatrixBlockPlay() {
  const [D, setD] = useState(3);
  const [M, setM] = useState(2);
  const [selectedBlock, setSelectedBlock] = useState<string | null>(null);
  const [showTranspose, setShowTranspose] = useState(false);
  const [showNumerical, setShowNumerical] = useState(false);
  const [hoveredBlock, setHoveredBlock] = useState<string | null>(null);
  
  // 鐢熸垚绀轰緥鏁板€?
  const generateSampleMatrix = (rows: number, cols: number, scale: number = 1) => {
    return Array(rows).fill(0).map(() => 
      Array(cols).fill(0).map(() => (Math.random() * 2 - 1) * scale)
    );
  };

  const [matrixValues] = useState(() => ({
    xx: generateSampleMatrix(D, D, 1),
    xy: generateSampleMatrix(D, M, 0.5),
    yx: generateSampleMatrix(M, D, 0.5),
    yy: generateSampleMatrix(M, M, 1),
    mux: generateSampleMatrix(D, 1, 5),
    muy: generateSampleMatrix(M, 1, 5),
  }));

  const blockColors = {
    xx: 'bg-blue-400',
    xy: 'bg-yellow-400',
    yx: 'bg-yellow-400',
    yy: 'bg-green-400',
    mux: 'bg-blue-400',
    muy: 'bg-green-400',
  };

  const blockInfo = {
    xx: { name: '危_蠂蠂', desc: `${D}脳${D} 鑷彉閲忓崗鏂瑰樊鐭╅樀`, color: 'blue' },
    xy: { name: '危_蠂纬', desc: `${D}脳${M} 浜掑崗鏂瑰樊鐭╅樀`, color: 'yellow' },
    yx: { name: '危_纬蠂', desc: `${M}脳${D} 浜掑崗鏂瑰樊杞疆`, color: 'yellow' },
    yy: { name: '危_纬纬', desc: `${M}脳${M} 鍥犲彉閲忓崗鏂瑰樊鐭╅樀`, color: 'green' },
    mux: { name: '渭_蠂', desc: `${D}脳1 鑷彉閲忓潎鍊糮, color: 'blue' },
    muy: { name: '渭_纬', desc: `${M}脳1 鍥犲彉閲忓潎鍊糮, color: 'green' },
  };

  const renderMatrix = (d: number, m: number) => {
    const totalSize = d + m;
    const cellSize = 40;
    
    return (
      <svg width={totalSize * cellSize + 40} height={totalSize * cellSize + 40} className="mx-auto">
        {/* 鐭╅樀杈规 */}
        <rect x="10" y="10" width={totalSize * cellSize} height={totalSize * cellSize} 
              fill="none" stroke="#cbd5e1" strokeWidth="2" rx="4"/>
        
        {/* 危_蠂蠂 block */}
        <g 
          onClick={() => setSelectedBlock('xx')}
          className="cursor-pointer transition-all"
          style={{ opacity: selectedBlock === null || selectedBlock === 'xx' ? 1 : 0.3 }}
        >
          <rect x="10" y="10" width={d * cellSize} height={d * cellSize} 
                fill="#60a5fa" rx="4"
                className="hover:opacity-80 transition-opacity"/>
          <text x={10 + d * cellSize / 2} y={10 + d * cellSize / 2} 
                textAnchor="middle" dominantBaseline="middle"
                className="fill-white font-bold text-sm">
            危_蠂蠂
          </text>
          <text x={10 + d * cellSize / 2} y={10 + d * cellSize / 2 + 16} 
                textAnchor="middle" dominantBaseline="middle"
                className="fill-white text-xs">
            {d}脳{d}
          </text>
        </g>

        {/* 危_蠂纬 block */}
        <g 
          onClick={() => setSelectedBlock('xy')}
          className="cursor-pointer transition-all"
          style={{ opacity: selectedBlock === null || selectedBlock === 'xy' || selectedBlock === 'yx' ? 1 : 0.3 }}
        >
          <rect x={10 + d * cellSize} y="10" width={m * cellSize} height={d * cellSize} 
                fill="#facc15" rx="4"
                className="hover:opacity-80 transition-opacity"/>
          <text x={10 + d * cellSize + m * cellSize / 2} y={10 + d * cellSize / 2} 
                textAnchor="middle" dominantBaseline="middle"
                className="fill-white font-bold text-sm">
            危_蠂纬
          </text>
          <text x={10 + d * cellSize + m * cellSize / 2} y={10 + d * cellSize / 2 + 16} 
                textAnchor="middle" dominantBaseline="middle"
                className="fill-white text-xs">
            {d}脳{m}
          </text>
        </g>

        {/* 危_纬蠂 block */}
        <g 
          onClick={() => setSelectedBlock('yx')}
          className="cursor-pointer transition-all"
          style={{ opacity: selectedBlock === null || selectedBlock === 'xy' || selectedBlock === 'yx' ? 1 : 0.3 }}
        >
          <rect x="10" y={10 + d * cellSize} width={d * cellSize} height={m * cellSize} 
                fill="#fbbf24" rx="4"
                className="hover:opacity-80 transition-opacity"/>
          <text x={10 + d * cellSize / 2} y={10 + d * cellSize + m * cellSize / 2} 
                textAnchor="middle" dominantBaseline="middle"
                className="fill-white font-bold text-sm">
            危_纬蠂
          </text>
          <text x={10 + d * cellSize / 2} y={10 + d * cellSize + m * cellSize / 2 + 16} 
                textAnchor="middle" dominantBaseline="middle"
                className="fill-white text-xs">
            {m}脳{d}
          </text>
        </g>

        {/* 危_纬纬 block */}
        <g 
          onClick={() => setSelectedBlock('yy')}
          className="cursor-pointer transition-all"
          style={{ opacity: selectedBlock === null || selectedBlock === 'yy' ? 1 : 0.3 }}
        >
          <rect x={10 + d * cellSize} y={10 + d * cellSize} width={m * cellSize} height={m * cellSize} 
                fill="#4ade80" rx="4"
                className="hover:opacity-80 transition-opacity"/>
          <text x={10 + d * cellSize + m * cellSize / 2} y={10 + d * cellSize + m * cellSize / 2} 
                textAnchor="middle" dominantBaseline="middle"
                className="fill-white font-bold text-sm">
            危_纬纬
          </text>
          <text x={10 + d * cellSize + m * cellSize / 2} y={10 + d * cellSize + m * cellSize / 2 + 16} 
                textAnchor="middle" dominantBaseline="middle"
                className="fill-white text-xs">
            {m}脳{m}
          </text>
        </g>

        {/* 鍔ㄧ敾鎸囩ず杞疆鍏崇郴 */}
        {showTranspose && (selectedBlock === 'xy' || selectedBlock === 'yx') && (
          <>
            <path 
              d={`M ${10 + d * cellSize + m * cellSize / 2} ${10 + d * cellSize - 10} 
                  Q ${10 + (d + m) * cellSize + 20} ${10 + d * cellSize / 2} 
                  ${10 + d * cellSize / 2} ${10 + d * cellSize + m * cellSize + 10}`}
              fill="none" stroke="#f97316" strokeWidth="3" strokeDasharray="5,5"
              className="animate-pulse"/>
            <text x={10 + (d + m) * cellSize / 2} y={10 + (d + m) * cellSize / 2}
                  textAnchor="middle" className="fill-orange-600 font-bold text-xs">
              杞疆
            </text>
          </>
        )}
      </svg>
    );
  };

  const renderMeanVector = (d: number, m: number) => {
    const cellSize = 40;
    const totalHeight = (d + m) * cellSize;

    return (
      <svg width={cellSize + 40} height={totalHeight + 40} className="mx-auto">
        <rect x="10" y="10" width={cellSize} height={totalHeight} 
              fill="none" stroke="#cbd5e1" strokeWidth="2" rx="4"/>
        
        {/* 渭_蠂 */}
        <g 
          onClick={() => setSelectedBlock('mux')}
          className="cursor-pointer"
          style={{ opacity: selectedBlock === null || selectedBlock === 'mux' ? 1 : 0.3 }}
        >
          <rect x="10" y="10" width={cellSize} height={d * cellSize} 
                fill="#60a5fa" rx="4"
                className="hover:opacity-80 transition-opacity"/>
          <text x={10 + cellSize / 2} y={10 + d * cellSize / 2} 
                textAnchor="middle" dominantBaseline="middle"
                className="fill-white font-bold text-sm">
            渭_蠂
          </text>
          <text x={10 + cellSize / 2} y={10 + d * cellSize / 2 + 14} 
                textAnchor="middle" dominantBaseline="middle"
                className="fill-white text-xs">
            {d}脳1
          </text>
        </g>

        {/* 渭_纬 */}
        <g 
          onClick={() => setSelectedBlock('muy')}
          className="cursor-pointer"
          style={{ opacity: selectedBlock === null || selectedBlock === 'muy' ? 1 : 0.3 }}
        >
          <rect x="10" y={10 + d * cellSize} width={cellSize} height={m * cellSize} 
                fill="#4ade80" rx="4"
                className="hover:opacity-80 transition-opacity"/>
          <text x={10 + cellSize / 2} y={10 + d * cellSize + m * cellSize / 2} 
                textAnchor="middle" dominantBaseline="middle"
                className="fill-white font-bold text-sm">
            渭_纬
          </text>
          <text x={10 + cellSize / 2} y={10 + d * cellSize + m * cellSize / 2 + 14} 
                textAnchor="middle" dominantBaseline="middle"
                className="fill-white text-xs">
            {m}脳1
          </text>
        </g>
      </svg>
    );
  };

  return (
    <div className="w-full bg-gradient-to-br from-purple-50 to-indigo-50 rounded-2xl p-6 border-2 border-purple-300">
      <div className="text-center mb-6">
        <h3 className="text-xl font-bold text-purple-800 mb-2">馃幃 鐭╅樀鍒嗗潡浜や簰鍣?/h3>
        <p className="text-sm text-purple-600">鎷栧姩婊戝潡鏀瑰彉缁村害锛岀偣鍑荤煩闃靛潡鏌ョ湅璇︽儏</p>
      </div>

      {/* 鎺у埗闈㈡澘 */}
      <div className="bg-white rounded-xl p-4 mb-6 shadow-sm">
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-bold text-blue-700 mb-2 block">
              鑷彉閲忕淮搴?D = {D}
            </label>
            <Slider 
              value={[D]} 
              onValueChange={(val) => setD(val[0])}
              min={1} max={5} step={1}
              className="mb-2"
            />
            <div className="text-xs text-slate-600">蠂 = [X鈧? X鈧? ..., X_D]岬€</div>
          </div>
          
          <div>
            <label className="text-sm font-bold text-green-700 mb-2 block">
              鍥犲彉閲忕淮搴?M = {M}
            </label>
            <Slider 
              value={[M]} 
              onValueChange={(val) => setM(val[0])}
              min={1} max={5} step={1}
              className="mb-2"
            />
            <div className="text-xs text-slate-600">纬 = [Y鈧? Y鈧? ..., Y_M]岬€</div>
          </div>
        </div>

        <div className="flex items-center gap-2 mt-4 flex-wrap">
          <button
            onClick={() => setShowTranspose(!showTranspose)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              showTranspose 
                ? 'bg-orange-500 text-white' 
                : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
            }`}
          >
            {showTranspose ? '闅愯棌杞疆鍏崇郴' : '鏄剧ず杞疆鍏崇郴'}
          </button>
          <button
            onClick={() => setShowNumerical(!showNumerical)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              showNumerical 
                ? 'bg-purple-500 text-white' 
                : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
            }`}
          >
            {showNumerical ? '闅愯棌鏁板€? : '鏄剧ず鏁板€肩煩闃?}
          </button>
          <button
            onClick={() => setSelectedBlock(null)}
            className="px-4 py-2 rounded-lg text-sm font-medium bg-slate-200 text-slate-700 hover:bg-slate-300 transition-all"
          >
            閲嶇疆閫夋嫨
          </button>
        </div>
      </div>

      {/* 鏁板€肩煩闃靛睍绀?*/}
      {showNumerical && selectedBlock && (
        <div className="bg-white rounded-xl p-5 shadow-lg border-2 border-purple-400 animate-in slide-in-from-top">
          <div className="font-bold text-purple-800 mb-3 flex items-center gap-2">
            <span>馃敘 鏁板€肩煩闃靛睍绀?/span>
            <span className="text-sm font-normal text-purple-600">
              ({blockInfo[selectedBlock as keyof typeof blockInfo].desc})
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="border-collapse">
              <tbody>
                {matrixValues[selectedBlock as keyof typeof matrixValues].map((row: number[], i: number) => (
                  <tr key={i}>
                    {row.map((val: number, j: number) => (
                      <td 
                        key={j} 
                        className="border border-slate-300 px-3 py-2 text-center font-mono text-sm hover:bg-purple-100 transition-colors cursor-pointer"
                      >
                        {val.toFixed(2)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-3 bg-purple-50 rounded p-2 text-xs text-purple-700">
            馃挕 杩欐槸涓€涓殢鏈虹敓鎴愮殑绀轰緥鐭╅樀锛岀敤浜庡睍绀虹煩闃电粨鏋?
          </div>
        </div>
      )}

      {/* 鐭╅樀鍙鍖?*/}
      <div className="grid md:grid-cols-5 gap-6 mb-6">
        <div className="md:col-span-3">
          <div className="text-center mb-2 font-bold text-purple-700">鍗忔柟宸煩闃?危</div>
          {renderMatrix(D, M)}
        </div>
        <div className="md:col-span-2">
          <div className="text-center mb-2 font-bold text-purple-700">鍧囧€煎悜閲?渭</div>
          {renderMeanVector(D, M)}
        </div>
      </div>

      {/* 閫変腑鍧楃殑璇︾粏淇℃伅 */}
      {selectedBlock && (
        <div className={`bg-gradient-to-r from-${blockInfo[selectedBlock as keyof typeof blockInfo].color}-50 to-${blockInfo[selectedBlock as keyof typeof blockInfo].color}-100 rounded-xl p-4 border-2 border-${blockInfo[selectedBlock as keyof typeof blockInfo].color}-300 animate-in slide-in-from-bottom duration-300`}>
          <div className="flex items-start gap-3">
            <div className={`w-12 h-12 ${blockColors[selectedBlock as keyof typeof blockColors]} rounded-lg flex items-center justify-center text-white font-bold shadow-lg`}>
              {blockInfo[selectedBlock as keyof typeof blockInfo].name.split('_')[1]}
            </div>
            <div className="flex-1">
              <div className="font-bold text-lg mb-1">
                {blockInfo[selectedBlock as keyof typeof blockInfo].name}
              </div>
              <div className="text-sm">
                {blockInfo[selectedBlock as keyof typeof blockInfo].desc}
              </div>
              {(selectedBlock === 'xy' || selectedBlock === 'yx') && (
                <div className="mt-2 bg-white rounded p-2 text-xs">
                  <strong>杞疆鍏崇郴锛?/strong> (危_纬蠂)岬€ = 危_蠂纬
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 浣跨敤鎻愮ず */}
      <div className="mt-6 bg-indigo-50 border-l-4 border-indigo-400 rounded-r-lg p-3">
        <div className="text-xs text-indigo-700">
          <strong>馃挕 浜掑姩鎻愮ず锛?/strong><br/>
          鈥?鎷栧姩婊戝潡瀹炴椂鏀瑰彉鐭╅樀缁村害<br/>
          鈥?鐐瑰嚮涓嶅悓鐨勭煩闃靛潡鏌ョ湅璇︾粏淇℃伅<br/>
          鈥?寮€鍚?鏄剧ず杞疆鍏崇郴"鐪嬑蠂纬鍜屛纬蠂鐨勮浆缃姩鐢?br/>
          鈥?瑙傚療鐭╅樀澶у皬濡備綍闅廌鍜孧鍙樺寲
        </div>
      </div>
    </div>
  );
}
