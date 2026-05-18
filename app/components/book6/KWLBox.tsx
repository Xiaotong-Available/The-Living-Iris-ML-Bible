'use client';
import React, { useEffect, useState } from 'react';

export default function KWLBox({ storageKey = 'kwl' }: { storageKey?: string }) {
  const [k, setK] = useState('');
  const [w, setW] = useState('');
  const [l, setL] = useState('');

  useEffect(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) {
        const parsed = JSON.parse(raw);
        setK(parsed.k || '');
        setW(parsed.w || '');
        setL(parsed.l || '');
      }
    } catch (e) {}
  }, [storageKey]);

  function save() {
    try {
      localStorage.setItem(storageKey, JSON.stringify({ k, w, l }));
    } catch (e) {}
  }

  return (
    <div className="bg-white rounded-lg shadow p-3">
      <h4 className="font-semibold mb-2">KWL — 记录你的想法</h4>
      <div className="text-xs text-slate-600 mb-2">K: 我知道的 • W: 我想知道的 • L: 我学到的</div>
      <textarea value={k} onChange={(e)=>setK(e.target.value)} placeholder="K: 我知道的内容" className="w-full p-2 border rounded text-sm mb-2" rows={2}/>
      <textarea value={w} onChange={(e)=>setW(e.target.value)} placeholder="W: 我想知道的内容" className="w-full p-2 border rounded text-sm mb-2" rows={2}/>
      <textarea value={l} onChange={(e)=>setL(e.target.value)} placeholder="L: 我学到的内容（学习后填写）" className="w-full p-2 border rounded text-sm" rows={2}/>
      <div className="flex gap-2 mt-2">
        <button onClick={save} className="px-3 py-1 bg-indigo-600 text-white rounded text-sm">保存</button>
        <button onClick={()=>{ setK(''); setW(''); setL(''); localStorage.removeItem(storageKey); }} className="px-3 py-1 bg-slate-100 rounded text-sm">清空</button>
      </div>
    </div>
  );
}


