import { useEffect } from "react";
import { Flame, Zap } from "lucide-react";
import { Toaster } from "@/components/ui/sonner";
import { useHashRoute } from "@/hooks/useHashRoute";
import { NAV_ITEMS, PAGE_TITLES } from "@/lib/routes";
import { ProgressProvider, useProgress } from "@/state/progress";
import { cn } from "@/lib/utils";
import { TodayPage } from "./pages/TodayPage";
import { VocabPage } from "./pages/VocabPage";
import { ReadListenPage } from "./pages/ReadListenPage";
import { SpeakWritePage } from "./pages/SpeakWritePage";
import { DialoguePage } from "./pages/DialoguePage";
import { QuestPage } from "./pages/QuestPage";
import { MePage } from "./pages/MePage";

export default function App() {
  return (
    <ProgressProvider>
      <AppShell />
      <Toaster position="top-center" />
    </ProgressProvider>
  );
}

function AppShell() {
  const route = useHashRoute();
  const { tasks, streak, state, level, checkedInToday, allTasksDone } = useProgress();
  const doneCount = tasks.filter((t) => t.done).length;

  useEffect(() => {
    window.scrollTo({ top: 0 });
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  }, [route.page, route.tab]);

  const renderPage = () => {
    switch (route.page) {
      case "vocab":
        return <VocabPage />;
      case "read":
        return <ReadListenPage initialTab={route.tab ?? undefined} />;
      case "write":
        return <SpeakWritePage initialTab={route.tab ?? undefined} />;
      case "talk":
        return <DialoguePage />;
      case "quest":
        return <QuestPage />;
      case "me":
        return <MePage />;
      default:
        return <TodayPage />;
    }
  };

  return (
    <div className="min-h-dvh lg:flex">
      {/* Sidebar (desktop) */}
      <aside className="sticky top-0 hidden h-dvh w-60 shrink-0 flex-col border-r border-border bg-background/80 px-4 py-5 backdrop-blur lg:flex">
        <a href="#/" className="flex items-center gap-2.5 px-2" aria-label="LingoLeap 语跃 首页">
          <img src="favicon.svg" alt="" className="size-9 rounded-xl" />
          <span>
            <span className="font-display block text-lg leading-none font-semibold">
              LingoLeap
            </span>
            <span className="mt-1 block text-[11px] tracking-wide text-muted-foreground">
              语跃 · 每日英语
            </span>
          </span>
        </a>

        <nav className="mt-7 flex-1 space-y-1" aria-label="主导航">
          {NAV_ITEMS.map((item) => {
            const active = item.page === route.page;
            return (
              <a
                key={item.page}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                  active
                    ? "bg-[var(--accent-soft)] text-primary"
                    : "text-muted-foreground hover:bg-secondary hover:text-foreground",
                )}
              >
                <item.icon className="size-4" />
                {item.label}
                {active && <span className="ml-auto size-1.5 rounded-full bg-primary" />}
              </a>
            );
          })}
        </nav>

        {/* Mini daily progress */}
        <div className="rounded-2xl border border-border bg-background p-4">
          {checkedInToday ? (
            <p className="text-xs font-semibold text-[var(--ok)]">今日已打卡 · 明天继续</p>
          ) : (
            <>
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium">今日任务</span>
                <span className="tabular-nums text-muted-foreground">
                  {doneCount}/{tasks.length}
                </span>
              </div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-secondary">
                <div
                  className="h-full rounded-full bg-primary transition-[width]"
                  style={{ width: `${(doneCount / tasks.length) * 100}%` }}
                />
              </div>
              <p className="mt-2 text-[11px] leading-relaxed text-muted-foreground">
                {allTasksDone ? "全部完成，回首页打卡领奖励" : "完成全部任务即可打卡"}
              </p>
            </>
          )}
          <div className="mt-3 flex items-center justify-between border-t border-border pt-3 text-xs">
            <span className="inline-flex items-center gap-1 text-muted-foreground">
              <Flame className="size-3.5 text-[var(--gold)]" /> {streak} 天连胜
            </span>
            <span className="font-semibold text-primary">Lv.{level.level}</span>
          </div>
        </div>
      </aside>

      <div className="min-w-0 flex-1">
        {/* Header */}
        <header className="sticky top-0 z-30 border-b border-border bg-background/85 backdrop-blur">
          <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 md:px-8">
            <div className="flex items-center gap-2.5 lg:hidden">
              <img src="favicon.svg" alt="" className="size-8 rounded-lg" />
              <span className="font-display text-base font-semibold">LingoLeap</span>
            </div>
            <div className="hidden items-center gap-2 text-sm lg:flex">
              <span className="text-muted-foreground">LingoLeap 语跃</span>
              <span className="text-muted-foreground/60">/</span>
              <span className="font-semibold">{PAGE_TITLES[route.page]}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-flex h-8 items-center gap-1.5 rounded-full border border-border bg-background px-3 text-xs font-semibold">
                <Flame className="size-3.5 text-[var(--gold)]" /> {streak} 天
              </span>
              <span className="inline-flex h-8 items-center gap-1.5 rounded-full border border-border bg-background px-3 text-xs font-semibold tabular-nums">
                <Zap className="size-3.5 text-primary" /> {state.xp} XP
              </span>
              <span className="hidden h-8 items-center rounded-full bg-primary px-3 text-xs font-semibold text-primary-foreground sm:inline-flex">
                Lv.{level.level} · {level.title}
              </span>
            </div>
          </div>
          {/* Mobile nav chips */}
          <nav
            className="scrollbar-none flex gap-1.5 overflow-x-auto px-4 pb-2.5 md:px-8 lg:hidden"
            aria-label="页面导航"
          >
            {NAV_ITEMS.map((item) => {
              const active = item.page === route.page;
              return (
                <a
                  key={item.page}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
                    active
                      ? "border-transparent bg-primary text-primary-foreground"
                      : "border-border bg-background text-muted-foreground",
                  )}
                >
                  <item.icon className="size-3.5" />
                  {item.label}
                </a>
              );
            })}
          </nav>
        </header>

        <main className="mx-auto w-full max-w-6xl px-4 py-6 md:px-8 md:py-8">
          {renderPage()}
          <footer className="mt-12 border-t border-border pt-5 text-xs leading-relaxed text-muted-foreground">
            LingoLeap 语跃 · 雅思 / 托福方向英语每日练习 · 学习进度仅保存在当前浏览器，无需登录
          </footer>
        </main>
      </div>
    </div>
  );
}
