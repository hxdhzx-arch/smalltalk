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

// Mock data for visual preview
const MOCK_CARDS: TalkCard[] = [
  {
    id: "1",
    original: "今天路上遇到一只特别热情的柯基",
    scene: "同事午餐",
    suggestion:
      "「你有没有遇到过那种，动物莫名其妙对你特别热情的时刻？今天有只柯基冲我狂摇尾巴，那一瞬间我觉得自己被选中了。说起来，你更喜欢猫还是狗？」",
    created_at: "2026-05-30T10:00:00Z",
  },
  {
    id: "2",
    original: "咖啡店店员记住了我的单",
    scene: "朋友闲聊",
    suggestion:
      "「今天咖啡店的店员记住了我的单，直接说'老样子对吧'。虽然我才去过三次，但那种被记住的感觉意外地好。你有没有哪家常去的店？」",
    created_at: "2026-05-29T14:00:00Z",
  },
  {
    id: "3",
    original: "发现公司楼下银杏树结果了",
    scene: "微信聊天",
    suggestion:
      "「你知道吗，我今天发现公司楼下那条路的银杏树居然结果了。每天走都没注意，突然看到的时候有点被治愈到。最近有没有什么让你突然开心的小事？」",
    created_at: "2026-05-28T09:00:00Z",
  },
  {
    id: "4",
    original: "在地铁上看到一个小孩在认真读书",
    scene: "同事午餐",
    suggestion:
      "「今天地铁上看到一个大概七八岁的小孩，特别认真地在读一本厚厚的书。周围都是刷手机的大人，就他一个人在看书，莫名觉得被治愈了。你小时候最爱看什么书？」",
    created_at: "2026-05-27T18:00:00Z",
  },
  {
    id: "5",
    original: "下班路上看到特别好看的晚霞",
    scene: "朋友闲聊",
    suggestion:
      "「昨天下班出来，天上的晚霞是那种粉紫色的，好看到我站在路边看了两分钟。然后发现旁边还站了三个人也在拍照，突然觉得这种默契挺好玩的。你最近有没有被什么意外的美景打动过？」",
    created_at: "2026-05-26T17:30:00Z",
  },
];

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

      const finalData: TalkCard[] = data && data.length > 0 ? data : MOCK_CARDS;
      setCards(finalData);
      const uniqueScenes = Array.from(new Set(finalData.map((d: TalkCard) => d.scene)));
      setScenes(uniqueScenes);
      setLoading(false);
    }

    fetchTalks();
  }, []);

  const filtered =
    activeScene === "全部"
      ? cards
      : cards.filter((c) => c.scene === activeScene);

  function formatDate(dateStr: string) {
    const d = new Date(dateStr);
    return `${d.getMonth() + 1}月${d.getDate()}日`;
  }

  return (
    <div className="mx-auto max-w-xl px-5 py-12">
      <h1 className="text-2xl font-bold tracking-tight mb-1">谈资库</h1>
      <p className="text-sm text-muted mb-8">
        你存下的所有谈资，下次聊天前来翻翻
      </p>

      {/* Scene filter tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {["全部", ...scenes].map((scene) => (
          <button
            key={scene}
            onClick={() => setActiveScene(scene)}
            className={`rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors ${
              activeScene === scene
                ? "bg-accent text-white"
                : "bg-subtle text-muted hover:text-foreground hover:bg-card-border/50"
            }`}
          >
            {scene}
          </button>
        ))}
      </div>

      {/* Loading */}
      {loading && (
        <p className="text-center text-muted py-16">加载中...</p>
      )}

      {/* Card list */}
      {!loading && (
        <div className="flex flex-col gap-3">
          {filtered.map((card) => (
            <div
              key={card.id}
              className="rounded-xl border border-card-border bg-card p-5 transition hover:shadow-sm"
            >
              {/* Header row */}
              <div className="flex items-center justify-between mb-3">
                <span className="rounded-full bg-accent-light px-2.5 py-0.5 text-xs font-medium text-accent">
                  {card.scene}
                </span>
                <span className="text-xs text-muted">
                  {formatDate(card.created_at)}
                </span>
              </div>

              {/* Original event */}
              <p className="text-base font-medium mb-3">{card.original}</p>

              {/* Suggestion */}
              <div className="rounded-lg bg-subtle p-3.5">
                <p className="text-xs font-medium text-muted mb-1.5">
                  可以这样聊
                </p>
                <p className="text-sm leading-relaxed">{card.suggestion}</p>
              </div>
            </div>
          ))}

          {filtered.length === 0 && (
            <p className="text-center text-muted py-16">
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
