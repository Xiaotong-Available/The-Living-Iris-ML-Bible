'use client';
import React, { useState } from 'react';

type Q = { id: string; q: string; options: string[]; answer: number };

const sampleQs: Q[] = [
  { id: 'q1', q: '数据一般可分为哪两类？', options: ['定量/定性', '监督/无监督', '连续/离散'], answer: 0 },
  { id: 'q2', q: '鸢尾花数据最后一列通常是？', options: ['特征', '样本ID', '分类标签'], answer: 2 },
];

export default function MicroQuiz({ questions = sampleQs }: { questions?: Q[] }) {
  const [answers, setAnswers] = useState<Record<string, number | null>>({});
  const [submitted, setSubmitted] = useState(false);

  function choose(id:string, idx:number){
    setAnswers(a => ({...a, [id]: idx}));
  }

  function submit(){
    setSubmitted(true);
  }

  return (
    <div className="bg-white rounded shadow-sm p-3 text-sm">
      <div className="font-semibold mb-2">微测验</div>
      <div className="space-y-3">
        {questions.map((q, i) => (
          <div key={q.id}>
            <div className="text-xs mb-1">{i+1}. {q.q}</div>
            <div className="flex gap-2">
              {q.options.map((opt, j) => {
                const sel = answers[q.id] === j;
                const isCorrect = submitted && j === q.answer;
                const wrong = submitted && sel && j !== q.answer;
                return (
                  <button key={j} onClick={()=>choose(q.id, j)} className={`px-2 py-1 rounded text-xs ${sel ? 'bg-indigo-600 text-white' : 'bg-slate-100' } ${isCorrect ? 'ring-2 ring-emerald-300' : ''} ${wrong ? 'line-through opacity-70' : ''}`}>
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-3 flex gap-2">
        <button onClick={submit} className="px-3 py-1 bg-amber-500 text-white rounded text-sm">提交</button>
      </div>
    </div>
  );
}


