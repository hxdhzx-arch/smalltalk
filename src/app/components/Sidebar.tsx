"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import type { User } from "@supabase/supabase-js";
import {
  Home,
  Search,
  SquarePen,
  Folder,
  History,
  LogOut,
  CircleUserRound,
} from "lucide-react";

const NAV_ITEMS = [
  { href: "/", icon: Home, label: "首页" },
  { href: "/search", icon: Search, label: "搜索", disabled: true },
  { href: "/record", icon: SquarePen, label: "新建记录" },
  { href: "/bank", icon: Folder, label: "谈资库" },
  { href: "/bank", icon: History, label: "历史记录" },
];

const MOBILE_ITEMS = [
  { href: "/", icon: Home, label: "首页" },
  { href: "/record", icon: SquarePen, label: "记录" },
  { href: "/bank", icon: Folder, label: "谈资库" },
];

export default function Sidebar() {
  const [user, setUser] = useState<User | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }: { data: { user: User | null } }) => {
      setUser(user);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event: string, session: { user: User | null } | null) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, [supabase.auth]);

  // Close menu on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    }
    if (menuOpen) {
      document.addEventListener("mousedown", handleClick);
      return () => document.removeEventListener("mousedown", handleClick);
    }
  }, [menuOpen]);

  async function handleLogout() {
    setMenuOpen(false);
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  }

  const avatarText = user?.email ? user.email.charAt(0).toUpperCase() : "?";

  function isActive(href: string) {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  }

  return (
    <>
      {/* ── Desktop: left sidebar ── */}
      <aside className="hidden sm:flex flex-col w-[72px] bg-neutral-900 text-neutral-400 border-r border-neutral-800 h-full py-4 items-center justify-between shrink-0">
        {/* Top: logo + nav */}
        <div className="flex flex-col items-center gap-6 w-full">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center justify-center w-10 h-10 rounded-full bg-accent text-white font-bold text-lg hover:opacity-90"
          >
            T
          </Link>

          {/* Nav icons */}
          <nav className="flex flex-col items-center gap-1 w-full">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);

              if (item.disabled) {
                return (
                  <div
                    key={item.label}
                    className="group relative p-3 rounded-xl text-neutral-600 cursor-default"
                  >
                    <Icon size={22} strokeWidth={1.8} />
                    <span className="sidebar-tooltip">{item.label}</span>
                  </div>
                );
              }

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`group relative p-3 rounded-xl transition-colors ${
                    active
                      ? "bg-white/10 text-white"
                      : "hover:bg-white/[0.06] hover:text-white"
                  }`}
                >
                  <Icon size={22} strokeWidth={1.8} />
                  <span className="sidebar-tooltip">{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bottom: user avatar */}
        <div className="relative flex flex-col items-center w-full" ref={menuRef}>
          {user ? (
            <>
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="group relative w-10 h-10 rounded-full bg-neutral-800 flex items-center justify-center text-sm font-medium text-white hover:ring-2 hover:ring-accent/60 transition-all"
              >
                {avatarText}
                <span className="sidebar-tooltip">{user.email}</span>
              </button>

              {/* Dropdown menu */}
              {menuOpen && (
                <div className="absolute bottom-14 left-1/2 -translate-x-1/2 w-36 bg-neutral-800 border border-neutral-700 rounded-xl shadow-xl py-1.5 z-50">
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2.5 px-3.5 py-2.5 text-sm text-neutral-300 hover:bg-white/[0.06] hover:text-white transition-colors rounded-lg mx-auto"
                  >
                    <LogOut size={15} strokeWidth={1.8} />
                    退出登录
                  </button>
                </div>
              )}
            </>
          ) : (
            <Link
              href="/login"
              className="group relative p-3 rounded-xl hover:bg-white/[0.06] hover:text-white transition-colors"
            >
              <CircleUserRound size={22} strokeWidth={1.8} />
              <span className="sidebar-tooltip">登录</span>
            </Link>
          )}
        </div>
      </aside>

      {/* ── Mobile: bottom tab bar ── */}
      <nav className="sm:hidden fixed bottom-0 left-0 right-0 bg-neutral-900 border-t border-neutral-800 flex items-stretch justify-around z-50 safe-bottom">
        {MOBILE_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);
          return (
            <Link
              key={item.label}
              href={item.href}
              className={`flex flex-col items-center justify-center gap-0.5 py-2.5 px-3 min-w-0 flex-1 transition-colors ${
                active ? "text-accent" : "text-neutral-500 active:text-white"
              }`}
            >
              <Icon size={20} strokeWidth={1.8} />
              <span className="text-[10px] font-medium">{item.label}</span>
            </Link>
          );
        })}

        {/* "我的" tab */}
        {user ? (
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className={`flex flex-col items-center justify-center gap-0.5 py-2.5 px-3 min-w-0 flex-1 transition-colors text-neutral-500 active:text-white`}
          >
            <div className="w-5 h-5 rounded-full bg-neutral-700 flex items-center justify-center text-[10px] font-bold text-white">
              {avatarText}
            </div>
            <span className="text-[10px] font-medium">我的</span>
          </button>
        ) : (
          <Link
            href="/login"
            className="flex flex-col items-center justify-center gap-0.5 py-2.5 px-3 min-w-0 flex-1 transition-colors text-neutral-500 active:text-white"
          >
            <CircleUserRound size={20} strokeWidth={1.8} />
            <span className="text-[10px] font-medium">我的</span>
          </Link>
        )}

        {/* Mobile logout popup */}
        {menuOpen && user && (
          <div className="absolute bottom-full mb-2 right-3 w-36 bg-neutral-800 border border-neutral-700 rounded-xl shadow-xl py-1.5 z-50">
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-2.5 px-3.5 py-2.5 text-sm text-neutral-300 hover:bg-white/[0.06] hover:text-white transition-colors rounded-lg"
            >
              <LogOut size={15} strokeWidth={1.8} />
              退出登录
            </button>
          </div>
        )}
      </nav>
    </>
  );
}
