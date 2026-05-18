'use client';
import { useMemo, useState } from 'react';
import VizPanel from './VizPanel';

export default function ConicClassifier() {
  const [A, setA] = useState(1);
  const [B, setB] = useState(0);
  const [C, setC] = useState(1);

  const delta = useMemo(() => B * B - 4 * A * C, [A, B, C]);

  const type = useMemo(() => {
    if (Math.abs(delta) < 1e-8) return '抛物线 (Δ=0)';
    if (delta < 0) {
      if (A > 0 && C > 0) return '椭圆 / 圆 (Δ<0, A、C 同号)';
      return '退化或虚椭圆 (Δ<0, A、C 异号或零)';
    }
    return '双曲线 (Δ>0)';
  }, [delta, A, C]);

  return (
    <VizPanel title="判别式与类型" desc="Δ = B² − 4AC，调 A,B,C 查看圆锥曲线类型">
      <div className="control-bar">
        <div className="control-group">
          <span className="control-label">A (x²)</span>
          <input type="range" min={-3} max={3} step={0.1} value={A} onChange={(e) => setA(+e.target.value)} />
          <span className="control-label">{A.toFixed(1)}</span>
        </div>
        <div className="control-group">
          <span className="control-label">B (xy)</span>
          <input type="range" min={-3} max={3} step={0.1} value={B} onChange={(e) => setB(+e.target.value)} />
          <span className="control-label">{B.toFixed(1)}</span>
        </div>
        <div className="control-group">
          <span className="control-label">C (y²)</span>
          <input type="range" min={-3} max={3} step={0.1} value={C} onChange={(e) => setC(+e.target.value)} />
          <span className="control-label">{C.toFixed(1)}</span>
        </div>
        <div className="pill">Δ = {delta.toFixed(3)}</div>
        <div className="pill">{type}</div>
        <div className="pill">符号指引：同号→椭圆，异号→双曲线，Δ=0→抛物线/退化</div>
      </div>
    </VizPanel>
  );
}





