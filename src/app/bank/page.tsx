"use client";

import { useState } from "react";

// ── 写死的假数据 ──────────────────────────────────
interface TalkCard {
  id: number;
  original: string;
  scene: string;
  suggestion: string;
}

const MOCK_CARDS: TalkCard[] = [
  {
    id: 1,
    original: "今天在电梯里遇到一只柯基，它冲我摇了摇尾巴。",
    scene: "同事午餐",
    suggestion:
      "「你有没有遇到过那种，动物莫名其妙对你特别热情的时刻？今天有只柯基冲我狂摇尾巴，说起来你更喜欢猫还是狗？」",
  },
  {
    id: 2,
    original: "路过一家咖啡店，闻到了特别像小时候奶奶做的桂花糕的味道。",
    scene: "约会",
    suggestion:
      "「今天闻到一个味道，一下子就被拉回小时候了。你有没有某个味道，一闻到就会想起某段记忆？」",
  },
  {
    id: 3,
    original: "公司楼下的便利店换了一个新店员，每次都会说谢谢光临。",
    scene: "同事午餐",
    suggestion:
      "「我发现楼下便利店新来了个店员，每次都超认真地说谢谢光临，搞得我都不好意思只买一瓶水了。你有没有被陌生人的小举动暖到过？」",
  },
  {
    id: 4,
    original: "昨晚做了一个梦，梦到自己会飞，飞过了整个城市。",
    scene: "家庭聚会",
    suggestion:
      "「昨晚做了个特别真实的梦，梦到自己在城市上空飞。你们小时候有没有做过那种会飞的梦？据说小孩子特别容易梦到飞。」",
  },
];

const SCENES = ["全部", "同事午餐", "约会", "家庭聚会"] as const;

// ── 页面组件 ──────────────────────────────────────
export default function BankPage() {
  const [activeScene, setActiveScene] = useState<string>("全部");

  const filtered =
    activeScene === "全部"
      ? MOCK_CARDS
      : MOCK_CARDS.filter((c) => c.scene === activeScene);

  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="text-2xl font-bold tracking-tight mb-6">谈资银行</h1>

      {/* 筛选标签 */}
      <div className="flex flex-wrap gap-2 mb-8">
        {SCENES.map((scene) => (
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

      {/* 卡片列表 */}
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
            这个场景下暂无谈资
          </p>
        )}
      </div>
    </div>
  );
}
