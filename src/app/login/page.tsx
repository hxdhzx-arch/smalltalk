"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignUp, setIsSignUp] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const supabase = createClient();

    if (isSignUp) {
      const { error } = await supabase.auth.signUp({ email, password });
      if (error) {
        setError(error.message);
        setLoading(false);
        return;
      }
    } else {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (error) {
        setError(error.message);
        setLoading(false);
        return;
      }
    }

    router.push("/");
    router.refresh();
  }

  return (
    <div className="mx-auto max-w-sm px-4 py-16">
      <h1 className="text-2xl font-bold tracking-tight mb-2 text-center">
        {isSignUp ? "注册账号" : "登录"}
      </h1>
      <p className="text-sm text-foreground/50 text-center mb-8">
        {isSignUp ? "创建你的谈资银行账号" : "登录你的谈资银行"}
      </p>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium mb-1.5 text-foreground/70"
          >
            邮箱
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="you@example.com"
            className="w-full rounded-lg border border-foreground/15 bg-transparent px-4 py-2.5 text-base placeholder:text-foreground/30 focus:outline-none focus:ring-2 focus:ring-foreground/20 transition"
          />
        </div>

        <div>
          <label
            htmlFor="password"
            className="block text-sm font-medium mb-1.5 text-foreground/70"
          >
            密码
          </label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
            placeholder="至少 6 位"
            className="w-full rounded-lg border border-foreground/15 bg-transparent px-4 py-2.5 text-base placeholder:text-foreground/30 focus:outline-none focus:ring-2 focus:ring-foreground/20 transition"
          />
        </div>

        {error && (
          <p className="text-sm text-red-500 bg-red-500/10 rounded-lg px-4 py-2">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-foreground text-background py-3 text-sm font-medium transition hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {loading ? "请稍候…" : isSignUp ? "注册" : "登录"}
        </button>
      </form>

      <p className="text-sm text-foreground/50 text-center mt-6">
        {isSignUp ? "已有账号？" : "还没有账号？"}
        <button
          onClick={() => {
            setIsSignUp(!isSignUp);
            setError(null);
          }}
          className="ml-1 text-foreground underline underline-offset-2 hover:text-foreground/70 transition-colors"
        >
          {isSignUp ? "去登录" : "注册一个"}
        </button>
      </p>
    </div>
  );
}
