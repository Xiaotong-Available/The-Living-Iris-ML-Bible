'use client';
import React from 'react';
import Link from 'next/link';
import PagePreserveRenderer from '@/components/book6/PagePreserveRenderer';
import KWLBox from '@/components/book6/KWLBox';
import MatrixViewer from '@/components/book6/MatrixViewer';
import GraphBuilder from '@/components/book6/GraphBuilder';
import MicroQuiz from '@/components/book6/MicroQuiz';

const raw = `# Chapter 01: 万物皆数 (Debug Render)

--- Page 1 ---

Debug render of Chapter 01 for troubleshooting.
`;

export default function Ch01Debug() {
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-8">
        <div className="max-w-4xl mx-auto px-6">
          <Link href="/book6" className="text-white/80 text-sm mb-2 inline-block">← 返回 Book6</Link>
          <h1 className="text-3xl font-bold">Chapter 01 — Debug Render</h1>
        </div>
      </header>
      <main className="max-w-5xl mx-auto px-6 py-8">
        <PagePreserveRenderer rawMarkdown={raw} title="Ch01 Debug" pageSlots={{0: <KWLBox storageKey="debug-kwl" />, 1: <MatrixViewer data={[{a:1,b:2},{a:3,b:4}]} />, 2: <GraphBuilder />, 3: <MicroQuiz />}} />
      </main>
    </div>
  );
}


