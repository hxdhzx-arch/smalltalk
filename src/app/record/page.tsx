"use client";

import { useState } from "react";

const MOCK_RESULT = `原始小事：今天在电梯里遇到一只柯基，它冲我摇了摇尾巴。

可以这样聊：
「你有没有遇到过那种，动物莫名其妙对你特别热情的时刻？今天有只柯基冲我狂摇尾巴，那一瞬间我觉得自己被选中了。说起来，你更喜欢猫还是狗？」

适用场景：同事午餐、约会`;

export default function RecordPage() {
  const [text, setText] = useState("");
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  function handleGenerate() {
    if (!text.trim()) return;
    setLoading(true);
    // 模拟 AI 生成延迟
    setTimeout(() => {
      setResult(MOCK_RESULT);
      setLoading(false);
    }, 800);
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

      {/* 按钮 */}
      <button
        onClick={handleGenerate}
        disabled={loading || !text.trim()}
        className="mt-4 w-full rounded-lg bg-foreground text-background py-3 text-sm font-medium transition hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed"
      >
        {loading ? "生成中…" : "生成谈资"}
      </button>

      {/* 假结果 */}
      {result && (
        <div className="mt-8 rounded-lg border border-foreground/10 bg-foreground/[0.03] p-5">
          <h2 className="text-sm font-semibold text-foreground/60 mb-3">
            生成结果
          </h2>
          <p className="whitespace-pre-line text-base leading-relaxed">
            {result}
          </p>
        </div>
      )}
    </div>
  );
}
