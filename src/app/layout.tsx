import type { Metadata } from "next";
import { Geist } from "next/font/google";
import Sidebar from "./components/Sidebar";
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
      <body className="flex h-screen bg-background text-foreground font-sans overflow-hidden sm:flex-row">
        <Sidebar />
        <main className="flex-1 overflow-y-auto pb-16 sm:pb-0">
          {children}
        </main>
      </body>
    </html>
  );
}
