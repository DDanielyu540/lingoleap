import { useState } from "react";
import {
  Award,
  BookA,
  BookOpen,
  CalendarCheck,
  CheckCircle2,
  Flame,
  Headphones,
  ListChecks,
  Lock,
  MessagesSquare,
  Mic,
  PenLine,
  RotateCcw,
  Star,
  Swords,
  type LucideIcon,
} from "lucide-react";
import { PageIntro } from "@/components/PageIntro";
import { ProgressRing } from "@/components/ProgressRing";
import { SpeechSettings } from "@/components/SpeechSettings";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { ACHIEVEMENTS } from "@/data/achievements";
import { DIALOGUES } from "@/data/dialogues";
import { LISTENINGS } from "@/data/listening";
import { QUEST_LEVELS } from "@/data/quests";
import { READINGS } from "@/data/reading";
import { SPEAKING_PROMPTS } from "@/data/speaking";
import { VOCAB } from "@/data/vocab";
import { WRITING_PROMPTS } from "@/data/writing";
import { useProgress } from "@/state/progress";
import { cn } from "@/lib/utils";

function shortDate(s: string): string {
  const [, m, d] = s.split("-");
  return `${Number(m)}月${Number(d)}日`;
}

export function MePage() {
  const { state, stats, level, streak, resetProgress } = useProgress();
  const unlockedCount = ACHIEVEMENTS.filter((a) => state.achievements[a.id]).length;

  const statCards: { icon: LucideIcon; label: string; value: string }[] = [
    { icon: CalendarCheck, label: "累计打卡", value: `${stats.checkins} 天` },
    { icon: Flame, label: "当前连胜", value: `${streak} 天` },
    { icon: Award, label: "最佳连胜", value: `${state.bestStreak} 天` },
    { icon: ListChecks, label: "完成任务", value: `${stats.tasksTotalDone} 项` },
    { icon: BookA, label: "已掌握单词", value: `${stats.masteredWords}/${VOCAB.length}` },
    { icon: BookOpen, label: "完成阅读", value: `${stats.readings}/${READINGS.length}` },
    { icon: Headphones, label: "完成听写", value: `${stats.listenings}/${LISTENINGS.length}` },
    { icon: MessagesSquare, label: "情景对话", value: `${stats.dialogues}/${DIALOGUES.length}` },
    { icon: Mic, label: "口语练习", value: `${stats.speaking}/${SPEAKING_PROMPTS.length}` },
    { icon: PenLine, label: "写作练习", value: `${stats.writing}/${WRITING_PROMPTS.length}` },
    { icon: Swords, label: "通关关卡", value: `${stats.questsCleared}/${QUEST_LEVELS.length}` },
    { icon: Star, label: "三星关卡", value: `${stats.threeStar} 关` },
  ];

  return (
    <div>
      <PageIntro
        eyebrow="我的成就 · My Journey"
        title="记录你的每一步成长"
        desc="打卡纪录、掌握的单词、完成的练习与解锁的徽章都会沉淀在这里。"
      />

      {/* Level card */}
      <section
        className="ink-card anim-fade-up flex flex-col items-start gap-6 p-6 md:flex-row md:items-center md:justify-between md:p-8"
        aria-label="学习等级"
      >
        <div className="min-w-0 flex-1">
          <p className="text-xs font-semibold tracking-[0.16em] uppercase opacity-80">学习等级</p>
          <div className="mt-2 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="font-display text-4xl leading-none font-semibold md:text-5xl">
              Lv.{level.level}
            </span>
            <span className="font-display text-2xl font-semibold opacity-90">{level.title}</span>
          </div>
          <p className="mt-3 text-sm opacity-85">
            累计获得 {state.xp} XP · 距离 Lv.{level.level + 1} 还差 {level.span - level.current} XP
          </p>
          <div className="mt-4 h-2 w-full max-w-md overflow-hidden rounded-full bg-white/20">
            <div
              className="h-full rounded-full bg-[var(--gold)] transition-[width]"
              style={{ width: `${level.percent}%` }}
            />
          </div>
          <p className="mt-1.5 text-xs opacity-75">
            本级进度 {level.current} / {level.span} XP
          </p>
        </div>
        <ProgressRing value={level.percent} size={128} stroke={10} className="text-[var(--gold)]">
          <span className="font-display text-3xl leading-none font-semibold">{level.percent}%</span>
          <span className="mt-1 text-[11px] opacity-75">本级进度</span>
        </ProgressRing>
      </section>

      {/* Stats */}
      <section className="anim-fade-up mt-4" aria-label="学习数据">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
          {statCards.map((s) => (
            <div key={s.label} className="paper-card flex items-center gap-3 p-3.5 md:p-4">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-primary">
                <s.icon className="size-4" />
              </span>
              <div className="min-w-0">
                <p className="font-display text-lg leading-none font-semibold">{s.value}</p>
                <p className="mt-1 text-xs text-muted-foreground">{s.label}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Achievements */}
      <section className="mt-8" aria-label="成就徽章">
        <div className="mb-3 flex items-baseline justify-between">
          <h2 className="font-display text-lg font-semibold">成就徽章</h2>
          <span className="text-xs text-muted-foreground">
            已解锁 {unlockedCount}/{ACHIEVEMENTS.length}
          </span>
        </div>
        <div className="anim-fade-up grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {ACHIEVEMENTS.map((a) => {
            const date = state.achievements[a.id];
            const unlocked = !!date;
            const Icon = a.icon;
            return (
              <div
                key={a.id}
                className={cn(
                  "rounded-2xl border p-4",
                  unlocked
                    ? "border-[var(--accent-line)] bg-[var(--accent-soft)]"
                    : "border-border bg-background",
                )}
              >
                <div className="flex items-start justify-between gap-2">
                  <span
                    className={cn(
                      "flex size-10 shrink-0 items-center justify-center rounded-xl",
                      unlocked
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-muted-foreground opacity-80",
                    )}
                  >
                    <Icon className="size-5" />
                  </span>
                  {unlocked ? (
                    <CheckCircle2 className="size-4 text-primary" />
                  ) : (
                    <Lock className="size-3.5 text-muted-foreground" />
                  )}
                </div>
                <p className={cn("mt-3 text-sm font-semibold", !unlocked && "text-muted-foreground")}>
                  {a.title}
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{a.desc}</p>
                <p
                  className={cn(
                    "mt-2 text-[11px] font-medium",
                    unlocked ? "text-primary" : "text-muted-foreground",
                  )}
                >
                  {unlocked ? `${shortDate(date)} 解锁` : "未解锁"}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Speech settings */}
      <section className="paper-card mt-8 p-5 md:p-6" aria-label="朗读设置">
        <h2 className="font-display text-lg font-semibold">朗读设置</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          朗读语音与语速会应用到听力听写、情景对话、示范回答与单词发音。
        </p>
        <SpeechSettings className="mt-4" />
      </section>

      {/* Local data */}
      <section className="paper-card mt-4 p-5 md:p-6" aria-label="本地数据">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-lg">
            <h2 className="font-display text-lg font-semibold">本地数据</h2>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
              所有学习进度、草稿与设置只保存在当前浏览器中，不会上传到任何服务器。更换浏览器、
              清除站点数据或使用无痕模式时，记录不会保留。
            </p>
          </div>
          <ResetButton onConfirm={resetProgress} />
        </div>
      </section>
    </div>
  );
}

function ResetButton({ onConfirm }: { onConfirm: () => void }) {
  const [open, setOpen] = useState(false);
  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger asChild>
        <Button variant="outline">
          <RotateCcw className="size-4" /> 重置学习进度
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>确定要重置全部学习进度吗？</AlertDialogTitle>
          <AlertDialogDescription>
            这将清空所有打卡记录、单词记忆进度、练习成绩、成就与草稿，且无法恢复。
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>取消</AlertDialogCancel>
          <AlertDialogAction
            variant="destructive"
            onClick={() => {
              setOpen(false);
              onConfirm();
            }}
          >
            确认重置
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
