"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

interface TalkCard {
  id: string;
  original: string;
  scene: string;
  suggestion: string;
  created_at: string;
}

export default function BankPage() {
  const [cards, setCards] = useState<TalkCard[]>([]);
  const [scenes, setScenes] = useState<string[]>([]);
  const [activeScene, setActiveScene] = useState("全部");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchTalks() {
      const supabase = createClient();
      const { data } = await supabase
        .from("talks")
        .select("*")
        .order("created_at", { ascending: false });

      if (data) {
        setCards(data);
        // 从数据中动态提取场景标签
        const uniqueScenes = Array.from(new Set(data.map((d) => d.scene)));
        setScenes(uniqueScenes);
      }
      setLoading(false);
    }

    fetchTalks();
  }, []);

  const filtered =
    activeScene === "全部"
      ? cards
      : cards.filter((c) => c.scene === activeScene);

  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="text-2xl font-bold tracking-tight mb-6">谈资银行</h1>

      {/* 筛选标签 */}
      <div className="flex flex-wrap gap-2 mb-8">
        {["全部", ...scenes].map((scene) => (
          <button
            key={scene}
            onClick={() => setActiveScene(scene)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
              activeScene === scene
                ? "bg-foreground text-background"
                : "bg-foreground/[0.06] text-foreground/70 hover:bg-foreground/[0.12]"
            }`}
          >
            {scene}
          </button>
        ))}
      </div>

      {/* 加载状态 */}
      {loading && (
        <p className="text-center text-foreground/40 py-10">加载中…</p>
      )}

      {/* 卡片列表 */}
      {!loading && (
        <div className="flex flex-col gap-4">
          {filtered.map((card) => (
            <div
              key={card.id}
              className="rounded-lg border border-foreground/10 p-5 transition hover:border-foreground/25"
            >
              {/* 场景标签 */}
              <span className="inline-block rounded-full bg-foreground/[0.06] px-3 py-0.5 text-xs font-medium text-foreground/60 mb-3">
                {card.scene}
              </span>

              {/* 原始小事 */}
              <p className="text-base font-medium mb-3">{card.original}</p>

              {/* 建议 */}
              <div className="text-sm text-foreground/60 leading-relaxed">
                <span className="font-medium text-foreground/80">
                  可以这样聊：
                </span>
                {card.suggestion}
              </div>
            </div>
          ))}

          {filtered.length === 0 && (
            <p className="text-center text-foreground/40 py-10">
              {cards.length === 0
                ? "你还没有存过谈资，去「记录」页面生成一条吧"
                : "这个场景下暂无谈资"}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
