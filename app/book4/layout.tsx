'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const chapters = [
  { id: '01', title: '不止向量' },
  { id: '02', title: '向量运算' },
  { id: '03', title: '向量范数' },
  { id: '04', title: '矩阵基础' },
  { id: '05', title: '特殊矩阵' },
  { id: '06', title: '矩阵运算' },
  { id: '07', title: '矩阵范数' },
  { id: '08', title: '矩阵乘法' },
  { id: '09', title: '逆矩阵' },
  { id: '10', title: '行列式' },
  { id: '11', title: '线性方程组' },
  { id: '12', title: '向量空间' },
  { id: '13', title: '线性变换' },
  { id: '14', title: '特征值分解' },
  { id: '15', title: '正交矩阵' },
  { id: '16', title: '对称矩阵' },
  { id: '17', title: '二次型' },
  { id: '18', title: '矩阵分解' },
  { id: '19', title: '奇异值分解' },
  { id: '20', title: '向量微积分' },
  { id: '21', title: '矩阵微积分' },
  { id: '22', title: '距离与相似' },
  { id: '23', title: '数据空间' },
  { id: '24', title: '数据分解' },
  { id: '25', title: '数据应用' },
];

export default function Book4Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [isNavOpen, setIsNavOpen] = useState(false);
  
  // 从路径中提取当前章节
  const currentChapter = pathname?.match(/ch(\d+)/)?.[1] || null;
  const currentIndex = chapters.findIndex(ch => ch.id === currentChapter);
  const prevChapter = currentIndex > 0 ? chapters[currentIndex - 1] : null;
  const nextChapter = currentIndex < chapters.length - 1 ? chapters[currentIndex + 1] : null;

  // 如果是主页面，不显示导航
  if (pathname === '/book4') {
    return <>{children}</>;
  }

  return (
    <div className="relative">
      {/* 固定侧边导航 - 桌面端 */}
      <nav className="fixed left-4 top-1/2 -translate-y-1/2 z-50 hidden xl:block">
        <div className="bg-slate-900/95 backdrop-blur-sm rounded-xl shadow-lg border border-slate-700 p-3 max-h-[80vh] overflow-y-auto">
          <Link href="/book4" className="text-xs font-semibold text-cyan-400 mb-3 px-2 block hover:text-cyan-300">
            ← Book4 目录
          </Link>
          <div className="space-y-0.5">
            {chapters.map((ch) => (
              <Link
                key={ch.id}
                href={`/book4/ch${ch.id}`}
                className={`block px-3 py-1.5 rounded-lg text-xs transition-all ${
                  currentChapter === ch.id
                    ? 'bg-cyan-600 text-white font-semibold'
                    : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                }`}
              >
                <span className="font-mono mr-1">Ch{ch.id}</span>
                <span className="hidden 2xl:inline">{ch.title}</span>
              </Link>
            ))}
          </div>
        </div>
      </nav>

      {/* 移动端顶部导航栏 */}
      <div className="fixed top-0 left-0 right-0 z-50 xl:hidden bg-slate-900/95 backdrop-blur-sm border-b border-slate-700">
        <div className="flex items-center justify-between px-4 py-2">
          <Link href="/book4" className="text-cyan-400 text-sm font-medium">
            ← 目录
          </Link>
          <span className="text-white font-bold">
            Ch{currentChapter} {currentChapter && chapters.find(c => c.id === currentChapter)?.title}
          </span>
          <button
            onClick={() => setIsNavOpen(!isNavOpen)}
            className="text-slate-400 hover:text-white p-1"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
        
        {/* 移动端章节列表下拉 */}
        {isNavOpen && (
          <div className="absolute top-full left-0 right-0 bg-slate-900/98 border-b border-slate-700 max-h-[60vh] overflow-y-auto">
            <div className="grid grid-cols-5 gap-1 p-2">
              {chapters.map((ch) => (
                <Link
                  key={ch.id}
                  href={`/book4/ch${ch.id}`}
                  onClick={() => setIsNavOpen(false)}
                  className={`px-2 py-2 rounded text-center text-xs font-medium transition-all ${
                    currentChapter === ch.id
                      ? 'bg-cyan-600 text-white'
                      : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                  }`}
                >
                  {ch.id}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* 底部固定前后章节导航 */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-slate-900/95 backdrop-blur-sm border-t border-slate-700">
        <div className="flex items-center justify-between px-4 py-3 max-w-4xl mx-auto">
          {prevChapter ? (
            <Link
              href={`/book4/ch${prevChapter.id}`}
              className="flex items-center gap-2 text-slate-400 hover:text-cyan-400 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              <div className="text-left">
                <div className="text-xs text-slate-500">上一章</div>
                <div className="text-sm font-medium">Ch{prevChapter.id} {prevChapter.title}</div>
              </div>
            </Link>
          ) : (
            <div />
          )}
          
          <Link
            href="/book4"
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg text-slate-300 text-sm font-medium transition-colors"
          >
            目录
          </Link>
          
          {nextChapter ? (
            <Link
              href={`/book4/ch${nextChapter.id}`}
              className="flex items-center gap-2 text-slate-400 hover:text-cyan-400 transition-colors"
            >
              <div className="text-right">
                <div className="text-xs text-slate-500">下一章</div>
                <div className="text-sm font-medium">Ch{nextChapter.id} {nextChapter.title}</div>
              </div>
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          ) : (
            <div />
          )}
        </div>
      </div>

      {/* 内容区域 - 添加顶部和底部padding避免被导航遮挡 */}
      <div className="pt-12 pb-20 xl:pt-0 xl:pb-20">
        {children}
      </div>
    </div>
  );
}
