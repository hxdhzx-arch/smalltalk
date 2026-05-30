"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

const MOCK_SUGGESTION = `「你有没有遇到过那种，动物莫名其妙对你特别热情的时刻？今天有只柯基冲我狂摇尾巴，那一瞬间我觉得自己被选中了。说起来，你更喜欢猫还是狗？」`;

const MOCK_SCENE = "同事午餐";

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
    // 模拟 AI 生成延迟
    setTimeout(() => {
      setResult({ suggestion: MOCK_SUGGESTION, scene: MOCK_SCENE });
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
    <div className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="text-2xl font-bold tracking-tight mb-6">记录小事</h1>

      {/* 输入区 */}
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="今天发生了什么小事？一句话就行"
        rows={4}
        className="w-full resize-none rounded-lg border border-foreground/15 bg-transparent px-4 py-3 text-base placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-foreground/20 transition"
      />

      {/* 生成按钮 */}
      <button
        onClick={handleGenerate}
        disabled={loading || !text.trim()}
        className="mt-4 w-full rounded-lg bg-foreground text-background py-3 text-sm font-medium transition hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed"
      >
        {loading ? "生成中…" : "生成谈资"}
      </button>

      {/* 结果 */}
      {result && (
        <div className="mt-8 rounded-lg border border-foreground/10 bg-foreground/[0.03] p-5">
          <h2 className="text-sm font-semibold text-foreground/60 mb-3">
            生成结果
          </h2>

          <p className="text-base font-medium mb-2">{text}</p>

          <span className="inline-block rounded-full bg-foreground/[0.06] px-3 py-0.5 text-xs font-medium text-foreground/60 mb-3">
            {result.scene}
          </span>

          <div className="text-sm text-foreground/60 leading-relaxed mb-4">
            <span className="font-medium text-foreground/80">
              可以这样聊：
            </span>
            {result.suggestion}
          </div>

          {/* 存入谈资银行按钮 */}
          <button
            onClick={handleSave}
            disabled={saving || saved}
            className={`w-full rounded-lg py-2.5 text-sm font-medium transition ${
              saved
                ? "bg-foreground/[0.06] text-foreground/50 cursor-default"
                : "border border-foreground/15 hover:bg-foreground/[0.05]"
            } disabled:cursor-not-allowed`}
          >
            {saving ? "保存中…" : saved ? "✓ 已存入谈资银行" : "存入谈资银行"}
          </button>
        </div>
      )}
    </div>
  );
}
