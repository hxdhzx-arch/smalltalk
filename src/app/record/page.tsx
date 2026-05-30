"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

const MOCK_SUGGESTIONS = [
  {
    suggestion:
      "「你有没有遇到过那种，动物莫名其妙对你特别热情的时刻？今天有只柯基冲我狂摇尾巴，那一瞬间我觉得自己被选中了。说起来，你更喜欢猫还是狗？」",
    scene: "同事午餐",
  },
  {
    suggestion:
      "「今天咖啡店的店员记住了我的单，直接说'老样子对吧'。虽然我才去过三次，但那种被记住的感觉意外地好。你有没有哪家常去的店？」",
    scene: "朋友闲聊",
  },
  {
    suggestion:
      "「你知道吗，我今天发现公司楼下那条路的银杏树居然结果了。每天走都没注意，突然看到的时候有点被治愈到。最近有没有什么让你突然开心的小事？」",
    scene: "微信聊天",
  },
];

export default function RecordPage() {
  const [text, setText] = useState("");
  const [result, setResult] = useState<{
    suggestion: string;
    scene: string;
  } | null>(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  function handleGenerate() {
    if (!text.trim()) return;
    setLoading(true);
    setSaved(false);
    setTimeout(() => {
      const mock =
        MOCK_SUGGESTIONS[Math.floor(Math.random() * MOCK_SUGGESTIONS.length)];
      setResult(mock);
      setLoading(false);
    }, 800);
  }

  async function handleSave() {
    if (!result) return;
    setSaving(true);

    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (user) {
      const { error } = await supabase.from("talks").insert({
        user_id: user.id,
        original: text,
        suggestion: result.suggestion,
        scene: result.scene,
      });

      if (!error) {
        setSaved(true);
      }
    }
    setSaving(false);
  }

  return (
    <div className="mx-auto max-w-xl px-5 py-12">
      <h1 className="text-2xl font-bold tracking-tight mb-1">记录小事</h1>
      <p className="text-sm text-muted mb-8">
        写下今天发生的一件小事，AI 帮你变成可以聊的谈资
      </p>

      {/* Input */}
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="比如：今天路上遇到一只特别热情的柯基..."
        rows={4}
        className="w-full resize-none rounded-xl border border-card-border bg-card px-4 py-3.5 text-base placeholder:text-muted/60 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent/40"
      />

      {/* Generate button */}
      <button
        onClick={handleGenerate}
        disabled={loading || !text.trim()}
        className="mt-4 w-full rounded-xl bg-accent py-3.5 text-sm font-medium text-white hover:bg-accent-hover disabled:opacity-40 disabled:cursor-not-allowed"
      >
        {loading ? "生成中..." : "生成谈资"}
      </button>

      {/* Result */}
      {result && (
        <div className="mt-8 rounded-xl border border-card-border bg-card p-6">
          <div className="flex items-start justify-between mb-4">
            <h2 className="text-sm font-semibold text-muted">生成结果</h2>
            <span className="rounded-full bg-accent-light px-3 py-0.5 text-xs font-medium text-accent">
              {result.scene}
            </span>
          </div>

          <p className="text-base font-medium mb-4 leading-relaxed">{text}</p>

          <div className="rounded-lg bg-subtle p-4 mb-5">
            <p className="text-xs font-medium text-muted mb-2">
              可以这样聊
            </p>
            <p className="text-sm leading-relaxed">{result.suggestion}</p>
          </div>

          <button
            onClick={handleSave}
            disabled={saving || saved}
            className={`w-full rounded-xl py-3 text-sm font-medium ${
              saved
                ? "bg-accent-light text-accent cursor-default"
                : "border border-card-border hover:bg-subtle"
            } disabled:cursor-not-allowed`}
          >
            {saving ? "保存中..." : saved ? "已存入谈资库" : "存入谈资库"}
          </button>
        </div>
      )}
    </div>
  );
}
