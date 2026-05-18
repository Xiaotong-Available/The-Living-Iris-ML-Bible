'use client';

import { useMemo, useState } from 'react';

type Guess = 'positive' | 'negative' | 'zero' | 'invertible' | 'singular';

function det2(a: number, b: number, c: number, d: number) {
  return a * d - b * c;
}

function classifyDet(det: number) {
  if (Math.abs(det) < 1e-6) return 'zero';
  return det > 0 ? 'positive' : 'negative';
}

function randInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function makeMatrix() {
  // Bias toward interesting cases: sometimes near-singular, sometimes clearly invertible.
  const mode = Math.random();
  if (mode < 0.25) {
    // Singular-ish: make rows proportional.
    const a = randInt(-3, 3) || 1;
    const b = randInt(-3, 3) || 2;
    const k = randInt(-2, 2);
    const c = k * a;
    const d = k * b;
    return { a, b, c, d };
  }
  if (mode < 0.5) {
    // Big area / obvious sign.
    const a = randInt(-4, 4);
    const d = randInt(-4, 4);
    const b = randInt(-1, 1);
    const c = randInt(-1, 1);
    return { a, b, c, d };
  }
  // General.
  return {
    a: randInt(-3, 3),
    b: randInt(-3, 3),
    c: randInt(-3, 3),
    d: randInt(-3, 3),
  };
}

export default function WhyDeterminantPlay() {
  const [seed, setSeed] = useState(0);
  const [stage, setStage] = useState<'sign' | 'invertible'>('sign');
  const [score, setScore] = useState({ right: 0, total: 0, streak: 0 });
  const [reveal, setReveal] = useState(false);

  const m = useMemo(() => makeMatrix(), [seed]);
  const det = useMemo(() => det2(m.a, m.b, m.c, m.d), [m]);
  const detSign = useMemo(() => classifyDet(det), [det]);
  const invertible = useMemo(() => Math.abs(det) >= 1e-6, [det]);

  const resetRound = () => {
    setReveal(false);
    setStage('sign');
    setSeed((s) => s + 1);
  };

  const answer = (g: Guess) => {
    let ok = false;
    if (stage === 'sign') {
      ok = g === detSign;
      setStage('invertible');
      setReveal(true);
    } else {
      ok = invertible ? g === 'invertible' : g === 'singular';
      setReveal(true);
    }

    setScore((s) => {
      const total = s.total + 1;
      const right = s.right + (ok ? 1 : 0);
      const streak = ok ? s.streak + 1 : 0;
      return { total, right, streak };
    });
  };

  const badgeColor = score.streak >= 5 ? 'bg-emerald-500/20 text-emerald-200 border-emerald-400/30' : score.streak >= 3 ? 'bg-blue-500/20 text-blue-200 border-blue-400/30' : 'bg-slate-700/40 text-slate-200 border-slate-600/50';

  return (
    <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-2xl p-6 my-8 shadow-xl text-white border border-slate-700/50">
      <div className="text-center mb-5">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs border bg-slate-800/60 border-slate-700/70">
          <span>Det Challenge</span>
          <span className={`px-2 py-0.5 rounded-full border ${badgeColor}`}>streak {score.streak}</span>
        </div>
        <h3 className="text-2xl font-bold mt-3">你能“凭直觉”读出 det 吗？</h3>
        <p className="text-slate-300 text-sm mt-2">
          现实里你不会每次都手算行列式。更重要的是：看到矩阵时，你是否能快速判断“变大/变小/翻转/塌缩”。
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-slate-800/60 rounded-xl p-5 border border-slate-700/50">
          <div className="text-sm text-slate-300 mb-3">本回合矩阵 A：</div>
          <div className="grid grid-cols-2 gap-2 w-fit">
            <div className="w-16 h-16 rounded-lg bg-slate-700/50 flex items-center justify-center font-mono text-xl">{m.a}</div>
            <div className="w-16 h-16 rounded-lg bg-slate-700/50 flex items-center justify-center font-mono text-xl">{m.b}</div>
            <div className="w-16 h-16 rounded-lg bg-slate-700/50 flex items-center justify-center font-mono text-xl">{m.c}</div>
            <div className="w-16 h-16 rounded-lg bg-slate-700/50 flex items-center justify-center font-mono text-xl">{m.d}</div>
          </div>

          <div className="mt-4 text-xs text-slate-400">
            提示：把两列想象成两支箭头。它们围出来的“带符号面积”就是 det。
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <button className={`px-3 py-2 rounded-lg text-sm border ${stage === 'sign' ? 'bg-blue-600/30 border-blue-400/40' : 'bg-slate-700/40 border-slate-600/50'}`} onClick={() => setStage('sign')}>
              Step 1: 符号
            </button>
            <button className={`px-3 py-2 rounded-lg text-sm border ${stage === 'invertible' ? 'bg-amber-600/30 border-amber-400/40' : 'bg-slate-700/40 border-slate-600/50'}`} onClick={() => setStage('invertible')}>
              Step 2: 是否可逆
            </button>
          </div>
        </div>

        <div className="bg-slate-800/60 rounded-xl p-5 border border-slate-700/50">
          <div className="text-sm text-slate-300 mb-3">
            {stage === 'sign' ? '问题 1：det 的符号是什么？' : '问题 2：这个矩阵可逆吗？'}
          </div>

          {stage === 'sign' ? (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <button className="px-3 py-3 rounded-lg bg-emerald-500/20 border border-emerald-400/30 hover:bg-emerald-500/30" onClick={() => answer('positive')}>det {'>'} 0</button>
              <button className="px-3 py-3 rounded-lg bg-amber-500/20 border border-amber-400/30 hover:bg-amber-500/30" onClick={() => answer('negative')}>det {'<'} 0</button>
              <button className="px-3 py-3 rounded-lg bg-rose-500/20 border border-rose-400/30 hover:bg-rose-500/30" onClick={() => answer('zero')}>det = 0</button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <button className="px-3 py-3 rounded-lg bg-blue-500/20 border border-blue-400/30 hover:bg-blue-500/30" onClick={() => answer('invertible')}>可逆（invertible）</button>
              <button className="px-3 py-3 rounded-lg bg-rose-500/20 border border-rose-400/30 hover:bg-rose-500/30" onClick={() => answer('singular')}>不可逆（singular）</button>
            </div>
          )}

          <div className="mt-4 rounded-lg border border-slate-700/50 bg-slate-900/40 p-4">
            <div className="flex items-center justify-between">
              <div className="text-sm text-slate-300">当前得分</div>
              <div className="font-mono text-sm text-slate-200">{score.right}/{score.total}</div>
            </div>

            {reveal ? (
              <div className="mt-3 text-sm">
                <div className="text-slate-200">
                  真实 det(A) = <span className="font-mono font-bold">{det}</span>
                </div>
                <div className="text-slate-300 mt-1">
                  {detSign === 'positive' && 'det > 0：保持方向（不翻转）'}
                  {detSign === 'negative' && 'det < 0：发生镜像翻转（方向翻转）'}
                  {detSign === 'zero' && 'det = 0：塌缩到一条线（信息丢失）'}
                </div>
                <div className="text-slate-300 mt-1">
                  {invertible ? '可逆：存在唯一逆变换' : '不可逆：没有逆（把不同点压到同一点）'}
                </div>
              </div>
            ) : (
              <div className="mt-3 text-xs text-slate-400">选择一个答案后，会揭示结果与解释。</div>
            )}
          </div>

          <div className="mt-4 flex gap-2">
            <button className="px-4 py-2 rounded-lg bg-slate-700/50 border border-slate-600/50 hover:bg-slate-700" onClick={resetRound}>
              下一题
            </button>
            <button className="px-4 py-2 rounded-lg bg-slate-700/50 border border-slate-600/50 hover:bg-slate-700" onClick={() => {
              setScore({ right: 0, total: 0, streak: 0 });
              resetRound();
            }}>
              清空分数
            </button>
          </div>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="rounded-xl bg-slate-800/60 border border-slate-700/50 p-4">
          <div className="text-sm font-semibold">为什么要学 det？</div>
          <div className="text-xs text-slate-300 mt-2">因为 det 一眼告诉你：变换有没有“丢维度”。丢了维度，很多算法会直接崩。</div>
        </div>
        <div className="rounded-xl bg-slate-800/60 border border-slate-700/50 p-4">
          <div className="text-sm font-semibold">在 ML 里出现在哪里？</div>
          <div className="text-xs text-slate-300 mt-2">雅可比、概率密度变换、可逆网络、数值稳定性（det≈0 代表病态）。</div>
        </div>
        <div className="rounded-xl bg-slate-800/60 border border-slate-700/50 p-4">
          <div className="text-sm font-semibold">你在练的是什么能力？</div>
          <div className="text-xs text-slate-300 mt-2">把“计算题”升级成“判断题”：快速做出工程决策（可逆/稳定/是否会塌缩）。</div>
        </div>
      </div>
    </div>
  );
}
