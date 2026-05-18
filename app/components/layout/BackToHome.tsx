'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function BackToHome() {
  const pathname = usePathname();
  
  // 根据当前路径确定返回的目录
  const getBookPath = () => {
    if (pathname?.startsWith('/book4')) return '/book4';
    if (pathname?.startsWith('/book5')) return '/book5';
    if (pathname?.startsWith('/book6')) return '/book6';
    if (pathname?.startsWith('/book2')) return '/book2';
    if (pathname?.startsWith('/book1')) return '/book1';
    return '/';
  };

  const getBookName = () => {
    if (pathname?.startsWith('/book4')) return 'Book4';
    if (pathname?.startsWith('/book5')) return 'Book5';
    if (pathname?.startsWith('/book6')) return 'Book6';
    if (pathname?.startsWith('/book2')) return 'Book2';
    if (pathname?.startsWith('/book1')) return 'Book1';
    return '首页';
  };

  const isBookPage = pathname?.match(/^\/book\d+$/);
  const isChapterPage = pathname?.match(/^\/book\d+\/ch\d+/);

  return (
    <div className="fixed top-4 right-4 z-50 flex items-center gap-2">
      {/* 返回书本选择页面 */}
      <Link
        href="/"
        className="flex items-center gap-2 px-3 py-2 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 border border-cyan-400/50"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <polyline points="9 22 9 12 15 12 15 22" />
        </svg>
        <span className="text-xs font-medium">全部书籍</span>
      </Link>

      {/* 返回当前书本目录（仅在章节页面显示） */}
      {isChapterPage && (
        <Link
          href={getBookPath()}
          className="flex items-center gap-2 px-3 py-2 bg-white hover:bg-slate-100 text-slate-700 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-200"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
          </svg>
          <span className="text-xs font-medium">{getBookName()}目录</span>
        </Link>
      )}
    </div>
  );
}
