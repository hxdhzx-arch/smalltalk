"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

// ── 人设定义 ──────────────────────────────────────
type PersonaKey = "cold_humor" | "sincere_story" | "knowledge" | "empathy";

const PERSONAS: Record<
  PersonaKey,
  { name: string; emoji: string; description: string }
> = {
  cold_humor: {
    name: "冷幽默型",
    emoji: "😏",
    description:
      "你擅长用不经意的反转和冷笑话打开话题，让人先愣一下、然后忍不住笑出来。你的谈资风格轻松不油腻，最适合用来破冰和化解尴尬。",
  },
  sincere_story: {
    name: "真诚故事型",
    emoji: "📖",
    description:
      "你喜欢把亲身经历娓娓道来，用细节和画面感让人身临其境。你的真实感是最大的魅力，别人听你说话会觉得踏实又有趣。",
  },
  knowledge: {
    name: "高知识密度型",
    emoji: "🧠",
    description:
      "你聊天时总能抛出让人眼前一亮的信息和观点，从冷知识到深度分析都信手拈来。跟你聊天就像开了一扇新窗户，总能学到点什么。",
  },
  empathy: {
    name: "共情共鸣型",
    emoji: "🤝",
    description:
      "你最擅长捕捉别人的情绪，用温暖的话让对方觉得「被看见了」。你的谈资不一定最炸场，但总能让人聊完后感觉心情变好了。",
  },
};

// ── 题目 ──────────────────────────────────────────
interface Option {
  text: string;
  persona: PersonaKey;
}

interface Question {
  title: string;
  options: Option[];
}

const QUESTIONS: Question[] = [
  {
    title: "聚会上你想加入一群不太熟的人聊天，你会怎么打开话题？",
    options: [
      { text: "先开个小玩笑活跃一下气氛", persona: "cold_humor" },
      { text: "分享一个自己最近的真实经历", persona: "sincere_story" },
      { text: "抛出一个有趣的冷知识或最近看到的新闻", persona: "knowledge" },
      { text: "先关心一下在场的人最近怎么样", persona: "empathy" },
    ],
  },
  {
    title: "朋友让你讲讲上周末发生的一件事，你会怎么讲？",
    options: [
      { text: "讲重点，最好带个出乎意料的反转", persona: "cold_humor" },
      {
        text: "从头到尾还原场景，让人有画面感",
        persona: "sincere_story",
      },
      { text: "重点分析这件事背后有意思的原因", persona: "knowledge" },
      {
        text: "重点讲自己和别人当时的感受和反应",
        persona: "empathy",
      },
    ],
  },
  {
    title: "跟一个刚认识的人独处，你通常会怎么做？",
    options: [
      { text: "主动找话题，用幽默化解尴尬", persona: "cold_humor" },
      { text: "从身边看到的小事聊起，自然展开", persona: "sincere_story" },
      {
        text: "等对方先开口，但一聊到感兴趣的话题就停不下来",
        persona: "knowledge",
      },
      {
        text: "先观察对方状态，找到共鸣点再开口",
        persona: "empathy",
      },
    ],
  },
  {
    title: "如果只能让别人记住你一个特质，你最希望是哪个？",
    options: [
      { text: "有趣、反应快", persona: "cold_humor" },
      { text: "真实、靠谱", persona: "sincere_story" },
      { text: "博学、有深度", persona: "knowledge" },
      { text: "温暖、容易亲近", persona: "empathy" },
    ],
  },
  {
    title: "以下哪种聊天内容最让你来劲？",
    options: [
      { text: "吐槽日常里那些荒诞又好笑的小事", persona: "cold_humor" },
      { text: "分享最近去了哪儿、吃了什么、见了谁", persona: "sincere_story" },
      { text: "讨论一个话题的不同角度和观点", persona: "knowledge" },
      { text: "聊彼此最近的心情和生活感受", persona: "empathy" },
    ],
  },
];

// ── 计算结果 ──────────────────────────────────────
function calcResult(answers: PersonaKey[]): PersonaKey {
  const counts: Record<PersonaKey, number> = {
    cold_humor: 0,
    sincere_story: 0,
    knowledge: 0,
    empathy: 0,
  };
  answers.forEach((a) => counts[a]++);

  let best: PersonaKey = "cold_humor";
  let max = 0;
  for (const key of Object.keys(counts) as PersonaKey[]) {
    if (counts[key] > max) {
      max = counts[key];
      best = key;
    }
  }
  return best;
}

// ── 页面组件 ──────────────────────────────────────
export default function QuizPage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<PersonaKey[]>([]);
  const [result, setResult] = useState<PersonaKey | null>(null);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  // 选择答案
  function handleSelect(persona: PersonaKey) {
    const next = [...answers, persona];

    if (next.length === QUESTIONS.length) {
      setAnswers(next);
      const personaResult = calcResult(next);
      setResult(personaResult);
      // 自动保存到数据库
      savePersona(personaResult);
    } else {
      setAnswers(next);
      setCurrentIndex(currentIndex + 1);
    }
  }

  // 保存人设到数据库
  async function savePersona(persona: PersonaKey) {
    setSaving(true);
    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (user) {
      await supabase.from("profiles").upsert({
        id: user.id,
        persona,
      });
      setSaved(true);
    }
    setSaving(false);
  }

  // 重新测试
  function handleRetry() {
    setCurrentIndex(0);
    setAnswers([]);
    setResult(null);
    setSaved(false);
  }

  // ── 结果页 ──
  if (result) {
    const persona = PERSONAS[result];
    return (
      <div className="mx-auto max-w-lg px-4 py-16 text-center">
        <p className="text-sm text-foreground/50 mb-2">你的表达人设是</p>
        <p className="text-5xl mb-4">{persona.emoji}</p>
        <h1 className="text-3xl font-bold tracking-tight mb-4">
          {persona.name}
        </h1>
        <p className="text-base text-foreground/70 leading-relaxed mb-4">
          {persona.description}
        </p>
        {saving && (
          <p className="text-sm text-foreground/40 mb-6">正在保存…</p>
        )}
        {saved && (
          <p className="text-sm text-foreground/40 mb-6">✓ 已保存到你的画像</p>
        )}
        <button
          onClick={handleRetry}
          className="rounded-lg border border-foreground/15 px-6 py-2.5 text-sm font-medium transition hover:bg-foreground/[0.05]"
        >
          重新测试
        </button>
      </div>
    );
  }

  // ── 答题页 ──
  const question = QUESTIONS[currentIndex];

  return (
    <div className="mx-auto max-w-lg px-4 py-10">
      {/* 进度 */}
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm text-foreground/50">
          {currentIndex + 1} / {QUESTIONS.length}
        </span>
      </div>
      <div className="h-1 w-full rounded-full bg-foreground/[0.08] mb-8">
        <div
          className="h-1 rounded-full bg-foreground/40 transition-all duration-300"
          style={{
            width: `${((currentIndex + 1) / QUESTIONS.length) * 100}%`,
          }}
        />
      </div>

      {/* 题目 */}
      <h2 className="text-xl font-bold tracking-tight mb-6">
        {question.title}
      </h2>

      {/* 选项 */}
      <div className="flex flex-col gap-3">
        {question.options.map((opt, i) => (
          <button
            key={i}
            onClick={() => handleSelect(opt.persona)}
            className="w-full text-left rounded-lg border border-foreground/10 px-5 py-4 text-base transition hover:border-foreground/30 hover:bg-foreground/[0.03] active:scale-[0.99]"
          >
            {opt.text}
          </button>
        ))}
      </div>
    </div>
  );
}
