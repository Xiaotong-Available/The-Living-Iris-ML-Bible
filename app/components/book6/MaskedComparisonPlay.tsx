'use client';
import React from 'react';
import PairplotPlay from './PairplotPlay';

export default function MaskedComparisonPlay({ missingRate = 0.4 }: { missingRate?: number }) {
  return (
    <div className="bg-white rounded-lg p-3 border shadow-sm">
      <h4 className="font-semibold mb-3">图2 vs 图4：原始数据（左）与引入缺失值（右）</h4>
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <div className="text-xs text-slate-600 mb-2">图 2：原始（无缺失）</div>
          <div style={{overflowX:'auto', border:'1px solid transparent', paddingBottom:8}}>
            <div style={{maxWidth: 720}}>
              <PairplotPlay initialMissing={0} showControls={false} />
            </div>
          </div>
        </div>
        <div>
          <div className="text-xs text-slate-600 mb-2">图 4：引入缺失值（示例）</div>
          <div style={{overflowX:'auto', border:'1px solid transparent', paddingBottom:8}}>
            <div style={{maxWidth: 720}}>
              <PairplotPlay initialMissing={missingRate} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


