'use client';
import React, { useState } from 'react';

export default function MicroQuizPlay() {
  const [qIdx, setQIdx] = useState(0);
  const [answer, setAnswer] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const qs = [
    {
      q: '锟?胃 锟?PCA 瑙掑害鏃讹紝鍗忔柟宸煩闃电殑浠€涔堟€ц川浼氬嚭鐜帮紵',
      options: ['鎴愪负闆剁煩锟?, '鎴愪负瀵硅鐭╅樀', '鍙樹负鍗曚綅鐭╅樀'],
      a: 1
    },
    {
      q: 'var(Y) = v岬€危v 涓紝鍝竴椤硅〃绀哄崗鍚岃础鐚紙鏉ヨ嚜涓や釜鍙橀噺鐨勪氦浜掞級锟?,
      options: ['v1虏路var(X1)', '2v1v2路cov', 'v2虏路var(X2)'],
      a: 1
    }
  ];

  const submit = () => {
    if (answer == null) return;
    const correct = Number(answer) === qs[qIdx].a;
    setFeedback(correct ? '鍥炵瓟姝ｇ‘ 锟? : '鍥炵瓟閿欒 鉂岋紝鍐嶈瘯锟?);
  };

  return (
    <div className="my-6 p-4 bg-white rounded-xl shadow-sm">
      <h4 className="font-bold text-slate-700 mb-2">灏忔祴楠岋細妫€楠岀悊锟?/h4>
      <div className="text-sm text-slate-600 mb-3">{qs[qIdx].q}</div>
      <div className="space-y-2 mb-3">
        {qs[qIdx].options.map((opt, i) => (
          <label key={i} className="flex items-center gap-2 text-sm">
            <input type="radio" name="opt" checked={answer === String(i)} onChange={()=>setAnswer(String(i))} />
            <span>{opt}</span>
          </label>
        ))}
      </div>
      <div className="flex gap-2">
        <button onClick={submit} className="px-3 py-1 bg-slate-100 rounded text-xs">鎻愪氦</button>
        <button onClick={()=>{ setAnswer(null); setFeedback(null); }} className="px-3 py-1 bg-slate-100 rounded text-xs">閲嶇疆</button>
        <button onClick={()=>{ setQIdx(i=> (i+1)%qs.length); setAnswer(null); setFeedback(null); }} className="px-3 py-1 bg-slate-100 rounded text-xs">涓嬩竴锟?/button>
      </div>
      {feedback && <div className="mt-3 text-sm">{feedback}</div>}
    </div>
  );
}


