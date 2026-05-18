import type { ReactNode } from 'react';
import './globals.css';

export const metadata = {
  title: 'Visualize-ML',
  description: 'Ch02 向量运算交互示例',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}






