"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import type { User } from "@supabase/supabase-js";

const NAV_ITEMS = [
  { href: "/", label: "首页" },
  { href: "/record", label: "记录" },
  { href: "/bank", label: "谈资库" },
  { href: "/quiz", label: "测试" },
];

export default function Navbar() {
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
    router.push("/");
    router.refresh();
  }

  return (
    <nav className="sticky top-0 z-50 border-b border-card-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-3xl items-center px-5">
        {/* Logo */}
        <Link
          href="/"
          className="text-base font-semibold tracking-tight text-foreground mr-8"
        >
          SmallTALk
        </Link>

        {/* Nav links */}
        <div className="flex items-center gap-1">
          {NAV_ITEMS.map(({ href, label }) => {
            const isActive =
              href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={`rounded-lg px-3 py-1.5 text-sm transition-colors ${
                  isActive
                    ? "bg-accent-light text-accent font-medium"
                    : "text-muted hover:text-foreground hover:bg-subtle"
                }`}
              >
                {label}
              </Link>
            );
          })}
        </div>

        {/* Auth */}
        <div className="ml-auto text-sm">
          {user ? (
            <button
              onClick={handleLogout}
              className="rounded-lg px-3 py-1.5 text-muted hover:text-foreground hover:bg-subtle transition-colors"
            >
              退出
            </button>
          ) : (
            <Link
              href="/login"
              className="rounded-lg bg-accent px-4 py-1.5 text-sm font-medium text-white hover:bg-accent-hover transition-colors"
            >
              登录
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
