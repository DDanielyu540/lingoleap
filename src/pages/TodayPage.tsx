import {
  BookA,
  BookOpen,
  Check,
  ChevronRight,
  Flame,
  Headphones,
  MessagesSquare,
  PenLine,
  Swords,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { PageIntro } from "@/components/PageIntro";
import { ProgressRing } from "@/components/ProgressRing";
import { DIALOGUES } from "@/data/dialogues";
import { LISTENINGS } from "@/data/listening";
import { QUEST_LEVELS } from "@/data/quests";
import { READINGS } from "@/data/reading";
import { VOCAB } from "@/data/vocab";
import {
  CHECKIN_XP,
  DAILY_TASKS,
  formatDateZh,
  lastNDates,
  weekdayShort,
  type TaskId,
} from "@/lib/progress";
import { vocabDueIds, vocabMasteredIds, vocabNewIds } from "@/lib/vocabQueue";
import { useProgress } from "@/state/progress";
import { cn } from "@/lib/utils";

const TASK_ICONS: Record<TaskId, LucideIcon> = {
  vocab: BookA,
  reading: BookOpen,
  listening: Headphones,
  output: PenLine,
  dialogue: MessagesSquare,
};

export function TodayPage() {
  const { state, today, day, tasks, allTasksDone, checkedInToday, checkIn, level, streak } =
    useProgress();

  const doneCount = tasks.filter((t) => t.done).length;
  const hour = new Date().getHours();
  const greeting = hour < 5 ? "夜深了" : hour < 11 ? "早上好" : hour < 14 ? "中午好" : hour < 18 ? "下午好" : "晚上好";
  const week = lastNDates(7, today);
  const weekCheckins = week.filter((d) => state.days[d]?.checkedIn).length;
  const xpByDay = week.map((d) => state.days[d]?.xp ?? 0);
  const maxXp = Math.max(10, ...xpByDay);

  const introDesc = checkedInToday
    ? "今日已打卡，想多练几组巩固一下吗？"
    : allTasksDone
      ? "全部任务已完成，点击打卡收下今天的奖励吧。"
      : `完成全部 ${DAILY_TASKS.length} 项每日任务并打卡，还差 ${DAILY_TASKS.length - doneCount} 项。`;

  const dueCount = vocabDueIds(state, today).length;
  const newCount = vocabNewIds(state).length;
  const masteredCount = vocabMasteredIds(state).length;

  const quickLinks: { href: string; icon: LucideIcon; title: string; desc: string }[] = [
    {
      href: "#/vocab",
      icon: BookA,
      title: "词汇积累",
      desc: `待复习 ${dueCount} · 新词 ${newCount} · 已掌握 ${masteredCount}/${VOCAB.length}`,
    },
    {
      href: "#/read",
      icon: BookOpen,
      title: "阅读理解",
      desc: `已完成 ${Object.keys(state.readings).length}/${READINGS.length} 篇 · 雅思风格短文与解析`,
    },
    {
      href: "#/read?tab=listen",
      icon: Headphones,
      title: "听力听写",
      desc: `已完成 ${Object.keys(state.listenings).length}/${LISTENINGS.length} 组 · 语音朗读 + 逐词对比`,
    },
    {
      href: "#/write",
      icon: PenLine,
      title: "口语与写作",
      desc: "示范回答、高分范文与写作自查清单",
    },
    {
      href: "#/talk",
      icon: MessagesSquare,
      title: "情景对话",
      desc: `已完成 ${Object.keys(state.dialogues).length}/${DIALOGUES.length} 个 · 咖啡店、租房、机场等真实场景`,
    },
    {
      href: "#/quest",
      icon: Swords,
      title: "闯关挑战",
      desc: `已通关 ${Object.keys(state.quests).length}/${QUEST_LEVELS.length} 关 · 每关 6 题、3 颗心`,
    },
  ];

  return (
    <div>
      <PageIntro
        eyebrow={`今日学习 · ${formatDateZh(today)}`}
        title={`${greeting}，开始今天的学习吧`}
        desc={introDesc}
      />

      <div className="grid gap-4 lg:grid-cols-[minmax(0,340px)_minmax(0,1fr)]">
        {/* Check-in card */}
        <section className="ink-card anim-fade-up flex flex-col gap-5 p-6" aria-label="今日打卡">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold tracking-[0.16em] uppercase opacity-80">
              今日打卡
            </span>
            <span className="text-xs opacity-75">{formatDateZh(today)}</span>
          </div>

          <div className="flex items-center gap-5">
            <ProgressRing value={(doneCount / tasks.length) * 100} size={122} stroke={10}>
              <span className="font-display text-3xl leading-none font-semibold">
                {doneCount}
                <span className="text-base opacity-70">/{tasks.length}</span>
              </span>
              <span className="mt-1 text-[11px] opacity-75">任务完成</span>
            </ProgressRing>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <Flame className="size-5 text-[var(--gold)]" />
                <span className="font-display text-2xl font-semibold leading-none">{streak}</span>
                <span className="text-sm opacity-80">天连胜</span>
              </div>
              <p className="mt-1.5 text-xs opacity-75">
                最佳纪录 {state.bestStreak} 天 · Lv.{level.level} {level.title}
              </p>
              <div className="mt-2.5 flex items-center gap-2 text-xs opacity-80">
                <span className="tabular-nums">{state.xp} XP</span>
                <span className="h-1 w-16 overflow-hidden rounded-full bg-white/20">
                  <span
                    className="block h-full rounded-full bg-[var(--gold)]"
                    style={{ width: `${level.percent}%` }}
                  />
                </span>
                <span>距下一级 {level.span - level.current}</span>
              </div>
            </div>
          </div>

          {checkedInToday ? (
            <div
              className="anim-stamp flex items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold"
              style={{ border: "2px dashed color-mix(in oklab, currentColor 45%, transparent)" }}
            >
              <Check className="size-4" /> 今日已打卡 · 明天继续
            </div>
          ) : (
            <button
              type="button"
              onClick={checkIn}
              disabled={!allTasksDone}
              className={cn(
                "flex w-full items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold transition-colors",
                allTasksDone
                  ? "pulse-ready cursor-pointer bg-[var(--gold)] text-[var(--gold-ink)] hover:brightness-105"
                  : "cursor-not-allowed bg-white/10 opacity-80",
              )}
            >
              {allTasksDone ? (
                <>
                  完成今日打卡 <span className="opacity-70">+{CHECKIN_XP} XP</span>
                </>
              ) : (
                <>还差 {tasks.length - doneCount} 项任务即可打卡</>
              )}
            </button>
          )}

          <div>
            <div className="mb-2 flex items-center justify-between text-xs opacity-75">
              <span>本周足迹</span>
              <span>已打卡 {weekCheckins} 天</span>
            </div>
            <div className="grid grid-cols-7 gap-1.5">
              {week.map((d) => {
                const on = !!state.days[d]?.checkedIn;
                const isToday = d === today;
                return (
                  <div
                    key={d}
                    title={d}
                    className={cn(
                      "flex size-8 items-center justify-center rounded-full border text-xs font-semibold",
                      on && "border-transparent bg-[var(--gold)] text-[var(--gold-ink)]",
                    )}
                    style={
                      !on
                        ? {
                            borderColor: `color-mix(in oklab, currentColor ${isToday ? 75 : 28}%, transparent)`,
                            opacity: isToday ? 0.95 : 0.6,
                          }
                        : undefined
                    }
                  >
                    {on ? <Check className="size-3.5" /> : weekdayShort(d)}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Daily tasks */}
        <section className="paper-card anim-fade-up p-4 md:p-5" aria-label="今日任务">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-lg font-semibold">今日任务</h2>
            <span className="text-xs text-muted-foreground">
              {checkedInToday ? "今天的任务已全部收尾，做得不错" : "完成全部任务并打卡，延续连胜"}
            </span>
          </div>
          <ul className="mt-3.5 space-y-2.5">
            {tasks.map(({ def, count, done }) => {
              const Icon = TASK_ICONS[def.id];
              return (
                <li
                  key={def.id}
                  className={cn(
                    "flex items-center gap-3 rounded-xl border px-3 py-3 transition-colors",
                    done ? "border-[var(--accent-line)] bg-[var(--accent-soft)]" : "border-border",
                  )}
                >
                  <span
                    className={cn(
                      "flex size-9 shrink-0 items-center justify-center rounded-lg",
                      done ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground",
                    )}
                  >
                    {done ? <Check className="size-4" /> : <Icon className="size-4" />}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold">{def.title}</p>
                    <p className="text-xs text-muted-foreground">{def.desc}</p>
                  </div>
                  {def.target > 1 && !done && (
                    <span className="hidden items-center gap-2 sm:flex">
                      <span className="h-1.5 w-20 overflow-hidden rounded-full bg-secondary">
                        <span
                          className="block h-full rounded-full bg-primary transition-[width]"
                          style={{ width: `${Math.min(100, (count / def.target) * 100)}%` }}
                        />
                      </span>
                      <span className="w-10 text-right text-xs tabular-nums text-muted-foreground">
                        {Math.min(count, def.target)}/{def.target}
                      </span>
                    </span>
                  )}
                  {done ? (
                    <span className="shrink-0 text-xs font-semibold text-primary">已完成</span>
                  ) : (
                    <a
                      href={def.href}
                      className="inline-flex shrink-0 items-center gap-1 rounded-lg px-2 py-1.5 text-xs font-semibold text-primary hover:bg-[var(--accent-soft)]"
                    >
                      去完成 <ChevronRight className="size-3.5" />
                    </a>
                  )}
                </li>
              );
            })}
          </ul>
          {day.checkedIn && (
            <p className="mt-3 text-xs text-muted-foreground">
              明天凌晨任务会刷新，连胜记录会自动延续。
            </p>
          )}
        </section>
      </div>

      {/* Quick entries */}
      <section className="mt-8" aria-label="快捷入口">
        <div className="mb-3 flex items-baseline justify-between">
          <h2 className="font-display text-lg font-semibold">练习模块</h2>
          <span className="text-xs text-muted-foreground">随时进入，进度自动保存</span>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {quickLinks.map((q) => (
            <a
              key={q.href}
              href={q.href}
              className="paper-card group flex items-start gap-3.5 p-4 transition-transform hover:-translate-y-0.5"
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-primary">
                <q.icon className="size-5" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center justify-between gap-2">
                  <span className="font-display text-base font-semibold">{q.title}</span>
                  <ChevronRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
                </span>
                <span className="mt-1 block text-xs leading-relaxed text-muted-foreground">
                  {q.desc}
                </span>
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* Weekly rhythm */}
      <section className="paper-card mt-8 p-5" aria-label="本周学习节奏">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-display text-lg font-semibold">本周学习节奏</h2>
          <span className="text-xs text-muted-foreground">每日获得经验值 · 单位 XP</span>
        </div>
        <div className="mt-4 flex items-end gap-2 sm:gap-3">
          {week.map((d, i) => {
            const xp = xpByDay[i];
            const barPx = xp > 0 ? Math.max(6, Math.round((xp / maxXp) * 76)) : 3;
            const isToday = d === today;
            return (
              <div key={d} className="flex flex-1 flex-col items-center justify-end gap-1.5">
                <span className="h-4 text-[11px] tabular-nums text-muted-foreground">
                  {xp > 0 ? xp : ""}
                </span>
                <span
                  className={cn(
                    "w-full max-w-10 rounded-t-md",
                    isToday ? "bg-primary" : "bg-[var(--accent-line)]",
                  )}
                  style={{ height: `${barPx}px` }}
                />
                <span
                  className={cn(
                    "text-xs",
                    isToday ? "font-semibold text-primary" : "text-muted-foreground",
                  )}
                >
                  {weekdayShort(d)}
                </span>
              </div>
            );
          })}
        </div>
        {xpByDay.every((v) => v === 0) && (
          <p className="mt-3 text-xs text-muted-foreground">
            本周还没有记录，完成任意练习即可点亮第一根柱子。
          </p>
        )}
      </section>
    </div>
  );
}
