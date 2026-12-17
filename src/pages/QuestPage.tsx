import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Heart,
  HeartCrack,
  Lock,
  RotateCcw,
  Star,
  Trophy,
  XCircle,
} from "lucide-react";
import { PageIntro } from "@/components/PageIntro";
import { Button } from "@/components/ui/button";
import { QUEST_LEVELS, isQuestUnlocked, type QuestLevel } from "@/data/quests";
import { useProgress } from "@/state/progress";
import { cn } from "@/lib/utils";

type QuestSession = {
  levelIdx: number;
  qIndex: number;
  hearts: number;
  selected: number | null;
  mistakes: number;
  wrong: { qIndex: number; selected: number }[];
  phase: "answering" | "feedback" | "result";
};

function Stars({ count, size = "size-4" }: { count: number; size?: string }) {
  return (
    <span className="flex items-center gap-1" aria-label={`${count} 星`}>
      {[1, 2, 3].map((n) => (
        <Star
          key={n}
          className={cn(
            size,
            n <= count ? "fill-[var(--gold)] text-[var(--gold)]" : "text-muted-foreground opacity-35",
          )}
        />
      ))}
    </span>
  );
}

export function QuestPage() {
  const { state, finishQuest } = useProgress();
  const [session, setSession] = useState<QuestSession | null>(null);

  const cleared = Object.keys(state.quests).length;
  const threeStar = Object.values(state.quests).filter((q) => q.stars >= 3).length;

  const startLevel = (levelIdx: number) =>
    setSession({
      levelIdx,
      qIndex: 0,
      hearts: 3,
      selected: null,
      mistakes: 0,
      wrong: [],
      phase: "answering",
    });

  /* ------------------------------ Level map ------------------------------ */
  if (!session) {
    return (
      <div>
        <PageIntro
          eyebrow="闯关挑战 · Quest Mode"
          title="三颗心，六道题，一路闯到底"
          desc="每关 6 道题、3 颗心：答错扣一颗心，心用完即挑战失败。零失误得 3 星，错 1 题 2 星，错 2 题 1 星。通过一关，解锁下一关。"
          right={
            <div className="flex gap-2">
              {[
                { label: "已通关", value: `${cleared}/${QUEST_LEVELS.length}` },
                { label: "三星关卡", value: `${threeStar}` },
              ].map((c) => (
                <div
                  key={c.label}
                  className="rounded-xl border border-border bg-background px-3.5 py-2 text-center"
                >
                  <p className="font-display text-lg leading-none font-semibold">{c.value}</p>
                  <p className="mt-1 text-[11px] text-muted-foreground">{c.label}</p>
                </div>
              ))}
            </div>
          }
        />

        <ol className="anim-fade-up mx-auto max-w-3xl space-y-4">
          {QUEST_LEVELS.map((lvl, i) => {
            const rec = state.quests[lvl.id];
            const unlocked = isQuestUnlocked(i, state.quests);
            return (
              <li key={lvl.id}>
                <div
                  className={cn(
                    "paper-card flex flex-col gap-4 p-5 sm:flex-row sm:items-center md:p-6",
                    !unlocked && "opacity-65",
                  )}
                >
                  <div className="flex items-center gap-4 sm:flex-1">
                    <span
                      className={cn(
                        "font-display flex size-14 shrink-0 items-center justify-center rounded-2xl text-xl font-semibold",
                        rec
                          ? "bg-[var(--gold)] text-[var(--gold-ink)]"
                          : unlocked
                            ? "bg-primary text-primary-foreground"
                            : "bg-secondary text-muted-foreground",
                      )}
                    >
                      {unlocked ? (
                        rec ? (
                          <Trophy className="size-6" />
                        ) : (
                          i + 1
                        )
                      ) : (
                        <Lock className="size-5" />
                      )}
                    </span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                        <span className="rounded-full bg-secondary px-2 py-0.5 text-[11px] font-medium text-muted-foreground">
                          {lvl.topic}
                        </span>
                        <span className="text-[11px] text-muted-foreground">
                          第 {i + 1} 关 · {lvl.questions.length} 题
                        </span>
                      </div>
                      <h3 className="font-display mt-1 text-lg leading-tight font-semibold md:text-xl">
                        {lvl.title}{" "}
                        <span className="text-base font-normal text-muted-foreground">
                          · {lvl.titleZh}
                        </span>
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-muted-foreground md:text-sm">
                        {lvl.desc}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                    <Stars count={rec?.stars ?? 0} />
                    {unlocked ? (
                      <Button
                        size="sm"
                        variant={rec ? "outline" : "default"}
                        onClick={() => startLevel(i)}
                      >
                        {rec ? (
                          <>
                            <RotateCcw className="size-3.5" /> 再挑战
                          </>
                        ) : (
                          <>
                            开始闯关 <ChevronRight className="size-4" />
                          </>
                        )}
                      </Button>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                        <Lock className="size-3.5" /> 通关上一关解锁
                      </span>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    );
  }

  /* ------------------------------ In a level ------------------------------ */
  const level: QuestLevel = QUEST_LEVELS[session.levelIdx];
  const total = level.questions.length;

  if (session.phase === "result") {
    const passed = session.hearts > 0;
    const stars = session.mistakes === 0 ? 3 : session.mistakes === 1 ? 2 : 1;
    const correct = total - session.mistakes;
    const rec = state.quests[level.id];
    const hasNext = session.levelIdx + 1 < QUEST_LEVELS.length;

    return (
      <div className="anim-fade-up mx-auto w-full max-w-2xl">
        <div className="paper-card anim-pop p-6 text-center md:p-8">
          <div
            className={cn(
              "mx-auto flex size-16 items-center justify-center rounded-full",
              passed
                ? "bg-[var(--gold-soft)] text-[var(--gold)]"
                : "bg-[var(--danger-soft)] text-[var(--danger)]",
            )}
          >
            {passed ? <Trophy className="size-8" /> : <HeartCrack className="size-8" />}
          </div>
          <p className="eyebrow mt-4">
            {level.titleZh} · 挑战结果
          </p>
          <h2 className="font-display mt-1 text-2xl font-semibold md:text-3xl">
            {passed ? "通关成功！" : "心用完了，挑战失败"}
          </h2>
          {passed && (
            <div className="anim-pop mt-3 flex justify-center gap-1.5">
              <Stars count={stars} size="size-9" />
            </div>
          )}
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
            {passed
              ? `答对 ${correct}/${total} 题 · 剩余 ${session.hearts} 颗心${rec && rec.stars > 0 ? ` · 本关最佳 ${rec.stars} 星` : ""}`
              : `本关共 ${total} 题，最多错 2 题才能保住一颗心通过。这次答对了 ${correct} 题，看看错题回顾再来一次。`}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-2.5">
            {passed && hasNext && (
              <Button onClick={() => startLevel(session.levelIdx + 1)}>
                挑战下一关 <ArrowRight />
              </Button>
            )}
            <Button
              variant={passed && hasNext ? "outline" : "default"}
              onClick={() => startLevel(session.levelIdx)}
            >
              <RotateCcw /> {passed ? "再挑战一次" : "重新挑战"}
            </Button>
            <Button variant="ghost" onClick={() => setSession(null)}>
              返回关卡地图
            </Button>
          </div>
        </div>

        {session.wrong.length > 0 && (
          <div className="paper-card mt-4 p-5 md:p-6">
            <h3 className="font-display text-lg font-semibold">
              错题回顾 · {session.wrong.length} 题
            </h3>
            <div className="mt-3 space-y-3">
              {session.wrong.map((w) => {
                const q = level.questions[w.qIndex];
                return (
                  <div key={w.qIndex} className="rounded-xl border border-border p-4">
                    <p className="text-sm leading-relaxed font-semibold">
                      {w.qIndex + 1}. {q.prompt}
                    </p>
                    <p className="mt-2 text-xs">
                      <span className="text-[var(--danger)]">你的选择：</span>
                      {q.options[w.selected]}
                    </p>
                    <p className="mt-1 text-xs">
                      <span className="font-medium text-[var(--ok)]">正确答案：</span>
                      {String.fromCharCode(65 + q.answer)}. {q.options[q.answer]}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                      {q.explain}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    );
  }

  const question = level.questions[session.qIndex];
  const answered = session.phase === "feedback";
  const isCorrect = session.selected === question.answer;
  const isLast = session.qIndex + 1 >= total;

  const answer = (i: number) => {
    if (session.phase !== "answering") return;
    const ok = i === question.answer;
    setSession({
      ...session,
      selected: i,
      phase: "feedback",
      hearts: session.hearts - (ok ? 0 : 1),
      mistakes: session.mistakes + (ok ? 0 : 1),
      wrong: ok ? session.wrong : [...session.wrong, { qIndex: session.qIndex, selected: i }],
    });
  };

  const next = () => {
    if (session.phase !== "feedback") return;
    if (session.hearts <= 0 || isLast) {
      if (session.hearts > 0) {
        const stars = session.mistakes === 0 ? 3 : session.mistakes === 1 ? 2 : 1;
        finishQuest(level.id, stars, total - session.mistakes, total);
      }
      setSession({ ...session, phase: "result" });
    } else {
      setSession({ ...session, qIndex: session.qIndex + 1, selected: null, phase: "answering" });
    }
  };

  return (
    <div className="anim-fade-up mx-auto w-full max-w-2xl">
      <div className="mb-4 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setSession(null)}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
        >
          <ArrowLeft className="size-4" /> 退出关卡
        </button>
        <div className="flex items-center gap-1" aria-label={`剩余 ${session.hearts} 颗心`}>
          {[1, 2, 3].map((n) => (
            <Heart
              key={n}
              className={cn(
                "size-5 transition-colors",
                n <= session.hearts
                  ? "fill-[var(--danger)] text-[var(--danger)]"
                  : "text-muted-foreground opacity-35",
              )}
            />
          ))}
        </div>
      </div>

      <div className="mb-2 flex items-center justify-between gap-3 text-xs text-muted-foreground">
        <span>
          <span className="font-medium text-foreground">{level.title}</span> · {level.titleZh}
        </span>
        <span className="tabular-nums">
          第 {session.qIndex + 1} / {total} 题
        </span>
      </div>
      <div className="mb-5 h-1.5 overflow-hidden rounded-full bg-secondary">
        <div
          className={cn(
            "h-full rounded-full transition-[width]",
            session.hearts > 0 ? "bg-primary" : "bg-[var(--danger)]",
          )}
          style={{
            width: `${((session.qIndex + (answered ? 1 : 0)) / total) * 100}%`,
          }}
        />
      </div>

      <div className="paper-card p-6 md:p-8">
        {question.passage && (
          <div className="scrollbar-thin font-display mb-5 max-h-64 overflow-y-auto rounded-xl bg-secondary p-4 text-[15px] leading-7 whitespace-pre-line">
            {question.passage}
          </div>
        )}
        <p className="text-base leading-relaxed font-semibold md:text-lg">{question.prompt}</p>

        <div className="mt-4 grid gap-2.5">
          {question.options.map((opt, i) => {
            const isAnswer = i === question.answer;
            const isPicked = session.selected === i;
            return (
              <button
                key={i}
                type="button"
                disabled={answered}
                onClick={() => answer(i)}
                className={cn(
                  "flex items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm font-medium transition-colors",
                  !answered &&
                    "cursor-pointer border-border hover:border-primary hover:bg-[var(--accent-soft)]",
                  answered && isAnswer && "border-[var(--ok)] bg-[var(--ok-soft)]",
                  answered &&
                    isPicked &&
                    !isAnswer &&
                    "anim-shake border-[var(--danger)] bg-[var(--danger-soft)]",
                  answered && !isAnswer && !isPicked && "border-border opacity-50",
                )}
              >
                <span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-secondary text-xs font-semibold">
                  {String.fromCharCode(65 + i)}
                </span>
                <span className="flex-1">{opt}</span>
                {answered && isAnswer && (
                  <CheckCircle2 className="size-4 shrink-0 text-[var(--ok)]" />
                )}
                {answered && isPicked && !isAnswer && (
                  <XCircle className="size-4 shrink-0 text-[var(--danger)]" />
                )}
              </button>
            );
          })}
        </div>

        {answered && (
          <div className="anim-fade-up mt-5 rounded-xl bg-secondary p-4">
            <p
              className={cn(
                "flex items-center gap-1.5 text-sm font-semibold",
                isCorrect ? "text-[var(--ok)]" : "text-[var(--danger)]",
              )}
            >
              {isCorrect ? (
                <>
                  <CheckCircle2 className="size-4" /> 答对了！
                </>
              ) : (
                <>
                  <XCircle className="size-4" /> 答错了，扣掉一颗心
                </>
              )}
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
              {question.explain}
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs text-muted-foreground">
                {session.hearts <= 0
                  ? "心已用完，本题后结束挑战"
                  : isCorrect
                    ? "保持节奏，继续前进"
                    : `还剩 ${session.hearts} 颗心，稳住`}
              </span>
              <Button onClick={next}>
                {session.hearts <= 0 || isLast ? "查看挑战结果" : "下一题"} <ArrowRight />
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
