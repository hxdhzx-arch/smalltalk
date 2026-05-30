import type { Metadata } from "next";
import { Geist } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "谈资银行",
  description: "谈资银行 — 你的谈资管理工具",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className={`${geistSans.variable} antialiased`}>
      <body className="min-h-screen flex flex-col bg-background text-foreground font-sans">
        {/* 顶部导航栏 */}
        <nav className="sticky top-0 z-50 border-b border-white/10 bg-background/80 backdrop-blur-md">
          <div className="mx-auto flex h-14 max-w-5xl items-center gap-6 px-4">
            <span className="text-lg font-semibold tracking-tight">谈资银行</span>
            <div className="flex gap-4 text-sm">
              <Link href="/" className="hover:text-foreground/70 transition-colors">
                首页
              </Link>
              <Link href="/record" className="hover:text-foreground/70 transition-colors">
                记录
              </Link>
              <Link href="/bank" className="hover:text-foreground/70 transition-colors">
                谈资银行
              </Link>
              <Link href="/quiz" className="hover:text-foreground/70 transition-colors">
                测试
              </Link>
            </div>
          </div>
        </nav>

        {/* 页面内容 */}
        <main className="flex-1">{children}</main>
      </body>
    </html>
  );
}
