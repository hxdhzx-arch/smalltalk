"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import type { User } from "@supabase/supabase-js";
import { Search, SquarePen, Folder, History, LogOut, CircleUserRound } from "lucide-react";

export default function Sidebar() {
  const [user, setUser] = useState<User | null>(null);
  const pathname = usePathname();
  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      setUser(user);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, [supabase.auth]);

  async function handleLogout() {
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  }

  // 计算头像首字母
  const avatarText = user?.email ? user.email.charAt(0).toUpperCase() : "?";

  // 导航项
  const navItems = [
    { href: "#search", icon: Search, label: "搜索" }, // 占位，可以后面实现功能
    { href: "/record", icon: SquarePen, label: "新建记录" },
    { href: "/bank", icon: Folder, label: "谈资银行" },
    { href: "#history", icon: History, label: "历史记录" },
  ];

  return (
    <>
      {/* 桌面端：左侧竖向窄边栏 */}
      <aside className="hidden sm:flex flex-col w-[72px] bg-neutral-900 text-neutral-400 border-r border-neutral-800 h-full py-4 items-center justify-between shrink-0">
        <div className="flex flex-col items-center gap-8 w-full">
          {/* Logo 占位 */}
          <Link href="/" className="flex items-center justify-center w-10 h-10 rounded-full bg-accent text-white font-bold text-lg hover:opacity-90 transition" title="谈资银行首页">
            T
          </Link>

          {/* 导航图标 */}
          <nav className="flex flex-col items-center gap-4 w-full">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              const Icon = item.icon;
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  title={item.label}
                  className={`p-3 rounded-xl transition-colors ${
                    isActive
                      ? "bg-accent/10 text-accent"
                      : "hover:bg-neutral-800 hover:text-white"
                  }`}
                >
                  <Icon size={22} strokeWidth={2} />
                </Link>
              );
            })}
          </nav>
        </div>

        {/* 底部用户区域 */}
        <div className="flex flex-col items-center gap-4 w-full">
          {user ? (
            <button
              onClick={handleLogout}
              title={`退出登录 (${user.email})`}
              className="w-10 h-10 rounded-full bg-neutral-800 flex items-center justify-center text-sm font-medium text-white hover:ring-2 hover:ring-accent transition-all"
            >
              {avatarText}
            </button>
          ) : (
            <Link
              href="/login"
              title="登录"
              className="p-3 rounded-xl hover:bg-neutral-800 hover:text-white transition-colors"
            >
              <CircleUserRound size={22} strokeWidth={2} />
            </Link>
          )}
        </div>
      </aside>

      {/* 移动端：底部横向标签栏 */}
      <nav className="sm:hidden fixed bottom-0 left-0 right-0 h-16 bg-neutral-900 border-t border-neutral-800 flex items-center justify-around px-2 z-50">
        <Link href="/" className="p-3 text-neutral-400 hover:text-white transition-colors" title="首页">
          <div className="w-7 h-7 rounded-full bg-accent flex items-center justify-center text-white text-xs font-bold">
            T
          </div>
        </Link>
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.label}
              href={item.href}
              title={item.label}
              className={`p-3 transition-colors ${
                isActive ? "text-accent" : "text-neutral-400 hover:text-white"
              }`}
            >
              <Icon size={22} strokeWidth={2} />
            </Link>
          );
        })}
        {user ? (
          <button onClick={handleLogout} title="退出" className="p-3 text-neutral-400 hover:text-white transition-colors">
             <LogOut size={22} strokeWidth={2} />
          </button>
        ) : (
          <Link href="/login" className="p-3 text-neutral-400 hover:text-white transition-colors">
             <CircleUserRound size={22} strokeWidth={2} />
          </Link>
        )}
      </nav>
    </>
  );
}
