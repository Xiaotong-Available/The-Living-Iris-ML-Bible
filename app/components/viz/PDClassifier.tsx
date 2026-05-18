'use client';
import { useMemo, useState } from 'react';
import VizPanel from './VizPanel';

function eig2x2Sym(a: number, b: number, c: number) {
  const tr = a + c;
  const det = a * c - b * b;
  const disc = Math.max(0, tr * tr / 4 - det);
  const s = Math.sqrt(disc);
  const l1 = tr / 2 + s;
  const l2 = tr / 2 - s;
  return { l1, l2, det };
}

export default function PDClassifier() {
  const [a, setA] = useState(1);
  const [b, setB] = useState(0);
  const [c, setC] = useState(1);

  const { l1, l2, det } = useMemo(() => eig2x2Sym(a, b, c), [a, b, c]);

  const type = useMemo(() => {
    if (l1 > 0 && l2 > 0) return '正定 (both λ>0)';
    if (l1 >= 0 && l2 >= 0) return '半正定 (λ≥0)';
    if (l1 < 0 && l2 < 0) return '负定 (both λ<0)';
    if (l1 <= 0 && l2 <= 0) return '半负定 (λ≤0)';
    return '不定 (符号混合，鞍形)';
  }, [l1, l2]);

  return (
    <VizPanel title="正定性判别 (2×2 对称)" desc="调 a,b,c，计算特征值并给出正定/不定判断">
      <div className="control-bar">
        <div className="control-group">
          <span className="control-label">a (x²)</span>
          <input type="range" min={-2} max={2} step={0.05} value={a} onChange={(e) => setA(+e.target.value)} />
          <span className="control-label">{a.toFixed(2)}</span>
        </div>
        <div className="control-group">
          <span className="control-label">b (xy/2)</span>
          <input type="range" min={-2} max={2} step={0.05} value={b} onChange={(e) => setB(+e.target.value)} />
          <span className="control-label">{b.toFixed(2)}</span>
        </div>
        <div className="control-group">
          <span className="control-label">c (y²)</span>
          <input type="range" min={-2} max={2} step={0.05} value={c} onChange={(e) => setC(+e.target.value)} />
          <span className="control-label">{c.toFixed(2)}</span>
        </div>
        <div className="pill">λ₁ = {l1.toFixed(3)}，λ₂ = {l2.toFixed(3)}</div>
        <div className="pill">det = {det.toFixed(3)} | 判别：{type}</div>
      </div>
    </VizPanel>
  );
}





