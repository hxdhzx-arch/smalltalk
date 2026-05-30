"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import type { User } from "@supabase/supabase-js";

export default function Navbar() {
  const [user, setUser] = useState<User | null>(null);
  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    // 获取当前用户
    supabase.auth.getUser().then(({ data: { user } }) => {
      setUser(user);
    });

    // 监听登录/退出事件
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, [supabase.auth]);

  async function handleLogout() {
    await supabase.auth.signOut();
    router.push("/");
    router.refresh();
  }

  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-5xl items-center gap-6 px-4">
        <Link href="/" className="text-lg font-semibold tracking-tight">
          谈资银行
        </Link>
        <div className="flex gap-4 text-sm">
          <Link
            href="/"
            className="hover:text-foreground/70 transition-colors"
          >
            首页
          </Link>
          <Link
            href="/record"
            className="hover:text-foreground/70 transition-colors"
          >
            记录
          </Link>
          <Link
            href="/bank"
            className="hover:text-foreground/70 transition-colors"
          >
            谈资银行
          </Link>
          <Link
            href="/quiz"
            className="hover:text-foreground/70 transition-colors"
          >
            测试
          </Link>
        </div>

        {/* 右侧：登录状态 */}
        <div className="ml-auto text-sm">
          {user ? (
            <button
              onClick={handleLogout}
              className="hover:text-foreground/70 transition-colors"
            >
              退出
            </button>
          ) : (
            <Link
              href="/login"
              className="hover:text-foreground/70 transition-colors"
            >
              登录
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
