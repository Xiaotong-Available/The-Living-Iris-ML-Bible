'use client';
import React, { useEffect, useState } from 'react';
import Link from 'next/link';

function KWLBox({ storageKey }: { storageKey: string }) {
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
    <div className="bg-white rounded-lg shadow p-4">
      <h4 className="font-semibold mb-2">KWL — 记录你的想法</h4>
      <div className="text-xs text-slate-600 mb-3">K: 我知道的 • W: 我想知道的 • L: 我学到的</div>
      <div className="grid grid-cols-1 gap-2">
        <textarea value={k} onChange={(e)=>setK(e.target.value)} placeholder="K: 我知道的内容" className="w-full p-2 border rounded text-sm" rows={3}/>
        <textarea value={w} onChange={(e)=>setW(e.target.value)} placeholder="W: 我想知道的内容" className="w-full p-2 border rounded text-sm" rows={3}/>
        <textarea value={l} onChange={(e)=>setL(e.target.value)} placeholder="L: 我学到的内容（学习后填写）" className="w-full p-2 border rounded text-sm" rows={3}/>
        <div className="flex gap-2">
          <button onClick={save} className="px-3 py-1 bg-indigo-600 text-white rounded text-sm">保存</button>
          <button onClick={()=>{ setK(''); setW(''); setL(''); localStorage.removeItem(storageKey); }} className="px-3 py-1 bg-slate-100 rounded text-sm">清空</button>
        </div>
      </div>
    </div>
  );
}

export default function Ch00Page() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white py-12">
        <div className="max-w-4xl mx-auto px-6">
          <Link href="/book6" className="text-white/80 text-sm mb-2 inline-block">← 返回目录</Link>
          <h1 className="text-3xl font-bold">Chapter 00 正文前 — 《数据有道》</h1>
          <p className="text-slate-100 mt-2">Preface / 使用说明 / 致谢</p>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-10 grid md:grid-cols-3 gap-6">
        <article className="md:col-span-2 space-y-6">
          <section className="bg-white rounded-lg p-6 shadow">
            <h2 className="text-xl font-semibold mb-3">前言（Preface）</h2>
            <p className="text-slate-700 leading-relaxed">
              本册《数据有道》为“鸢尾花书”系列实践板块，目的在于把数学、编程和可视化工具应用于具体的数据科学与机器学习场景，帮助读者实现“学数学、用数学、爱上数学”的目标。
            </p>
            <p className="text-slate-600 mt-3">
              作者希望通过大量可视化示例、编程练习与实践项目，让学习过程充满好奇与可操作性，而非枯燥记忆。
            </p>
          </section>

          <section className="bg-white rounded-lg p-6 shadow">
            <h2 className="text-xl font-semibold mb-3">如何使用本书（How to Use the Book）</h2>
            <ul className="list-disc list-inside text-slate-700 space-y-2">
              <li>结合微课视频（B站）与配套 Python 代码进行“看→做→思考”式学习。</li>
              <li>每章配备思维导图、代码与交互 App，优先动手实践以巩固理解。</li>
              <li>推荐使用 Jupyter / JupyterLab 跑代码，并尝试复制书中交互 App（Streamlit/Plotly）。</li>
            </ul>
            <div className="mt-4 text-sm text-slate-500">
              资源：<a className="text-indigo-600" href="https://github.com/Visualize-ML">GitHub: Visualize-ML</a> · B站: 生姜 DrGinger
            </div>
          </section>

          <section className="bg-white rounded-lg p-6 shadow">
            <h2 className="text-xl font-semibold mb-3">目录节选 / 本册结构</h2>
            <p className="text-slate-700 leading-relaxed">
              本册共含 25 章，分为数据处理、时间数据、图论基础、图的分析、图与矩阵、图论实践六大板块（详见书中目录）。
            </p>
            <div className="mt-4 grid sm:grid-cols-2 gap-2 text-sm">
              <Link href="/book6/ch01" className="block p-3 bg-slate-50 rounded border">Chapter 01 • 万物皆数</Link>
              <Link href="/book6/ch02" className="block p-3 bg-slate-50 rounded border">Chapter 02 • 缺失值</Link>
              <Link href="/book6/ch03" className="block p-3 bg-slate-50 rounded border">Chapter 03 • 离群值</Link>
              <Link href="/book6/ch04" className="block p-3 bg-slate-50 rounded border">Chapter 04 • 数据转换</Link>
            </div>
          </section>
        </article>

        <aside className="space-y-6">
          <div className="bg-white rounded-lg p-4 shadow">
            <h4 className="font-semibold mb-2">快速资源</h4>
            <ul className="text-sm text-slate-700 space-y-2">
              <li><a className="text-indigo-600" href="https://github.com/Visualize-ML">代码仓库 (GitHub)</a></li>
              <li><a className="text-indigo-600" href="https://space.bilibili.com/513194466">微课视频 (B站)</a></li>
              <li><a className="text-indigo-600" href="mailto:jiang.visualize.ml@gmail.com">联系作者</a></li>
            </ul>
          </div>

          <KWLBox storageKey="book6-ch00-kwl" />

          <div className="bg-white rounded-lg p-4 shadow text-sm">
            <div className="font-medium mb-2">交互建议</div>
            <ul className="text-slate-700 space-y-1">
              <li>先看目录，再看对应微课视频。</li>
              <li>运行配套代码，尝试修改参数观察变化。</li>
              <li>完成每章后的“动手练习”并记录 KWL。</li>
            </ul>
          </div>
        </aside>
      </main>
    </div>
  );
}


