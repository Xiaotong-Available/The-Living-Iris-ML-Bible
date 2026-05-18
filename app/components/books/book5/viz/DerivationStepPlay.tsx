'use client';
import React, { useState } from 'react';

const steps = [
  {
    formula: 'Y = v岬€蠂',
    text: '瀹氫箟锛氭部鏂瑰悜 v 鎶曞奖闅忔満鍚戦噺 蠂'
  },
  {
    formula: 'E(Y) = v岬€渭',
    text: '鏈熸湜绾挎€э紝鎶曞奖鍚庣殑鏈熸湜鏄師鏈熸湜锟?v 涓婄殑鎶曞奖'
  },
  {
    formula: 'var(Y) = v岬€危v',
    text: '鏂瑰樊鐨勪簩娆″瀷琛ㄨ揪锛屽睍锟?v 锟?危 鐨勪氦锟?
  },
  {
    formula: '危_纬 = V岬€危V',
    text: '鎶婂崗鏂瑰樊琛ㄧず鍦ㄦ柊鍧愭爣绯讳腑锛岃嫢 V 涓虹壒寰佸悜閲忕煩闃靛垯瀵硅锟?
  }
];

export default function DerivationStepPlay() {
  const [idx, setIdx] = useState(0);
  return (
    <div className="my-6 p-4 bg-white rounded-xl shadow-sm">
      <div className="flex justify-between items-center mb-3">
        <div>
          <h4 className="font-bold text-slate-700">閫愭鎺ㄥ锛氬叧閿叕寮忓锟?/h4>
          <div className="text-xs text-slate-500">鐐瑰嚮鈥滀笅涓€姝モ€濋€愭灞曞紑鍏紡涓庣畝鐭В锟?/div>
        </div>
      </div>

      <div className="p-3 bg-slate-50 rounded">
        <div className="text-lg font-mono text-indigo-700 mb-2">{steps[idx].formula}</div>
        <div className="text-sm text-slate-600 mb-3">{steps[idx].text}</div>
        <div className="flex gap-2">
          <button aria-label="Previous derivation step" onClick={()=>setIdx(i=>Math.max(0,i-1))} className="px-3 py-1 bg-slate-100 rounded text-xs">涓婁竴锟?/button>
          <button aria-label="Next derivation step" onClick={()=>setIdx(i=>Math.min(steps.length-1,i+1))} className="px-3 py-1 bg-slate-100 rounded text-xs">涓嬩竴锟?/button>
          <button aria-label="Reset derivation" onClick={()=>setIdx(0)} className="px-3 py-1 bg-slate-100 rounded text-xs">閲嶇疆</button>
        </div>
      </div>
    </div>
  );
}


