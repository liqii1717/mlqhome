import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'MLQ 的物品',
  description: '物品管理系统主页',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
