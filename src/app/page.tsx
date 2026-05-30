import Link from "next/link";

export default function HomePage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-3.5rem)] px-5">
      {/* Hero */}
      <div className="max-w-lg text-center">
        <p className="text-sm font-medium text-accent mb-4 tracking-wide">
          为内向的你设计
        </p>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-tight mb-5">
          把每天的小事
          <br />
          变成下次能
          <br />
          <span className="text-accent">自然开口的谈资</span>
        </h1>
        <p className="text-base text-muted leading-relaxed mb-10 max-w-sm mx-auto">
          记录生活中的小事，AI 帮你变成可以轻松聊起来的话题。
          不用硬找话题，不用刻意社交。
        </p>

        <Link
          href="/record"
          className="inline-flex items-center justify-center rounded-xl bg-accent px-8 py-3.5 text-base font-medium text-white hover:bg-accent-hover transition-colors shadow-sm"
        >
          开始记录
        </Link>

        <p className="mt-4 text-xs text-muted">
          先做一个
          <Link href="/quiz" className="underline underline-offset-2 hover:text-foreground ml-0.5">
            表达风格测试
          </Link>
          ，了解你的聊天人设
        </p>
      </div>

      {/* Feature hints */}
      <div className="mt-20 mb-10 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl w-full">
        {[
          {
            title: "随手记录",
            desc: "一句话记下今天的小事",
          },
          {
            title: "AI 生成谈资",
            desc: "自动变成可以聊的话题",
          },
          {
            title: "谈资库",
            desc: "存起来，下次聊天随时翻",
          },
        ].map((f) => (
          <div
            key={f.title}
            className="rounded-xl border border-card-border bg-card p-5 text-center"
          >
            <h3 className="text-sm font-semibold mb-1.5">{f.title}</h3>
            <p className="text-xs text-muted leading-relaxed">{f.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
