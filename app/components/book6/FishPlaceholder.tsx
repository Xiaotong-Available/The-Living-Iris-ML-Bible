'use client';
import React from 'react';

export default function FishPlaceholder() {
  return (
    <div className="bg-white/20 rounded p-4 border border-dashed border-slate-200 text-center">
      <svg width="100%" height="120" viewBox="0 0 600 120" preserveAspectRatio="xMidYMid meet">
        <defs>
          <linearGradient id="g" x1="0" x2="1">
            <stop offset="0" stopColor="#a7f3d0" />
            <stop offset="1" stopColor="#06b6d4" />
          </linearGradient>
        </defs>
        <g transform="translate(40,10)">
          <path d="M10 60 C40 20, 120 10, 180 40 C220 60, 220 60, 300 60 C220 60, 220 60, 180 80 C120 110, 40 100, 10 60 Z" fill="url(#g)" opacity="0.9" />
          <circle cx="200" cy="50" r="6" fill="#0ea5a4" />
          <g transform="translate(310,30)">
            <path d="M0 0 L20 10 L0 20 Z" fill="#0ea5a4" />
          </g>
          <text x="320" y="95" fontSize="12" fill="#0f172a">图 1：缺失值（装饰图，示意）</text>
        </g>
      </svg>
    </div>
  );
}


