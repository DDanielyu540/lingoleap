import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Coffee,
  House,
  Plane,
  RotateCcw,
  School,
  Users,
  Volume2,
  XCircle,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { PageIntro } from "@/components/PageIntro";
import { Button } from "@/components/ui/button";
import { DIALOGUES, getDialogue, type DialogueScenario } from "@/data/dialogues";
import { useSpeech } from "@/hooks/useSpeech";
import { useProgress } from "@/state/progress";
import { cn } from "@/lib/utils";

const SCENARIO_ICONS: Record<DialogueScenario["icon"], LucideIcon> = {
  coffee: Coffee,
  home: House,
  plane: Plane,
  school: School,
  users: Users,
};

const LEVEL_LABEL: Record<number, string> = { 1: "入门", 2: "进阶", 3: "挑战" };

function LevelDots({ level }: { level: number }) {
  return (
    <span className="flex items-center gap-1">
      {[1, 2, 3].map((n) => (
        <span
          key={n}
          className={cn("h-1.5 w-4 rounded-full", n <= level ? "bg-primary" : "bg-border")}
        />
      ))}
      <span className="ml-1 text-xs text-muted-foreground">{LEVEL_LABEL[level]}</span>
    </span>
  );
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function DialoguePage() {
  const { state } = useProgress();
  const [active, setActive] = useState<{ id: string; attempt: number } | null>(null);
  const scenario = active ? getDialogue(active.id) : undefined;

  if (active && scenario) {
    return (
      <DialogueRunner
        key={`${active.id}-${active.attempt}`}
        scenario={scenario}
        onExit={() => setActive(null)}
        onRetry={() => setActive({ id: active.id, attempt: active.attempt + 1 })}
      />
    );
  }

  return (
    <div>
      <PageIntro
        eyebrow="情景对话 · Real-life Dialogues"
        title="在真实场景里，说出得体的英语"
        desc="咖啡店点单、租房看房、机场值机、校园选课、项目沟通——每一轮对方先开口，你从三个回应中选出最自然、最得体的一句，并得到逐句点评。"
        right={
          <div className="rounded-xl border border-border bg-background px-3.5 py-2 text-center">
            <p className="font-display text-lg leading-none font-semibold">
              {Object.keys(state.dialogues).length}/{DIALOGUES.length}
            </p>
            <p className="mt-1 text-[11px] text-muted-foreground">已体验场景</p>
          </div>
        }
      />

      <section className="anim-fade-up grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {DIALOGUES.map((d) => {
          const Icon = SCENARIO_ICONS[d.icon];
          const rec = state.dialogues[d.id];
          return (
            <button
              key={d.id}
              type="button"
              onClick={() => setActive({ id: d.id, attempt: Date.now() })}
              className="paper-card group flex flex-col items-start gap-2 p-5 text-left transition-transform hover:-translate-y-0.5"
            >
              <div className="flex w-full items-center justify-between">
                <span className="flex size-11 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-primary">
                  <Icon className="size-5" />
                </span>
                <LevelDots level={d.level} />
              </div>
              <h3 className="font-display mt-1 text-xl leading-snug font-semibold">{d.title}</h3>
              <p className="text-sm font-medium text-primary">{d.titleZh}</p>
              <p className="text-xs text-muted-foreground">
                {d.place} · {d.turns.length} 轮对话
              </p>
              <p className="text-xs leading-relaxed text-muted-foreground">{d.desc}</p>
              <div className="mt-auto flex w-full items-center justify-between pt-2">
                {rec ? (
                  <span className="rounded-full bg-[var(--ok-soft)] px-2.5 py-0.5 text-xs font-medium text-[var(--ok)]">
                    最佳 {rec.best}/{rec.total} 轮
                  </span>
                ) : (
                  <span className="text-xs text-muted-foreground">还没练习过</span>
                )}
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary">
                  进入场景
                  <ChevronRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </button>
          );
        })}
      </section>
    </div>
  );
}

/* ----------------------------- Dialogue runner ----------------------------- */

type TurnRecord = { turn: number; chosen: number; correct: boolean };

function DialogueRunner({
  scenario,
  onExit,
  onRetry,
}: {
  scenario: DialogueScenario;
  onExit: () => void;
  onRetry: () => void;
}) {
  const { state, finishDialogue } = useProgress();
  const speech = useSpeech();
  const Icon = SCENARIO_ICONS[scenario.icon];
  const total = scenario.turns.length;

  const [turnIdx, setTurnIdx] = useState(0);
  const [phase, setPhase] = useState<"choose" | "feedback" | "done">("choose");
  const [chosenOrder, setChosenOrder] = useState<number | null>(null);
  const [orders] = useState<number[][]>(() =>
    scenario.turns.map((t) => shuffle(t.options.map((_, i) => i))),
  );
  const [history, setHistory] = useState<TurnRecord[]>([]);
  const [correctCount, setCorrectCount] = useState(0);

  const turn = scenario.turns[turnIdx];
  const order = orders[turnIdx];
  const npcKey = `dlg-${scenario.id}-${turnIdx}`;

  // Auto-play each NPC line as the conversation advances.
  useEffect(() => {
    speech.speak(`dlg-${scenario.id}-${turnIdx}`, scenario.turns[turnIdx].npc);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [turnIdx]);

  const selectedOriginal = chosenOrder !== null ? order[chosenOrder] : null;
  const selectedOption = selectedOriginal !== null ? turn.options[selectedOriginal] : null;
  const selectedCorrect = !!selectedOption?.correct;
  const correctOriginal = turn.options.findIndex((o) => o.correct);

  const choose = (displayIdx: number) => {
    if (phase !== "choose") return;
    const ok = !!turn.options[order[displayIdx]].correct;
    setChosenOrder(displayIdx);
    setCorrectCount((c) => c + (ok ? 1 : 0));
    setPhase("feedback");
  };

  const next = () => {
    if (phase !== "feedback" || chosenOrder === null) return;
    const rec: TurnRecord = {
      turn: turnIdx,
      chosen: order[chosenOrder],
      correct: selectedCorrect,
    };
    const newHistory = [...history, rec];
    setHistory(newHistory);
    if (turnIdx + 1 >= total) {
      finishDialogue(scenario.id, correctCount, total);
      setPhase("done");
    } else {
      setTurnIdx(turnIdx + 1);
      setChosenOrder(null);
      setPhase("choose");
    }
  };

  const backButton = (
    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
      <button
        type="button"
        onClick={() => {
          speech.stop();
          onExit();
        }}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
      >
        <ArrowLeft className="size-4" /> 返回场景列表
      </button>
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <Icon className="size-4" />
        <span className="font-medium text-foreground">{scenario.title}</span>
        <span>
          · {scenario.titleZh} · {scenario.place}
        </span>
      </div>
    </div>
  );

  if (phase === "done") {
    const bestRec = state.dialogues[scenario.id];
    const perfect = correctCount === total;
    return (
      <div className="anim-fade-up mx-auto w-full max-w-3xl">
        {backButton}
        <div className="paper-card anim-pop p-6 md:p-8">
          <div className="text-center">
            <p className="eyebrow">{scenario.titleZh} · 对话完成</p>
            <h2 className="font-display mt-2 text-3xl font-semibold">
              {correctCount}
              <span className="text-lg font-normal text-muted-foreground">
                {" "}
                / {total} 轮得体回应
              </span>
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              {perfect
                ? "每一轮都回应得地道又礼貌，完美通关！"
                : correctCount >= total - 1
                  ? "整体很得体，看看下面不太理想的轮次，换个说法会更好。"
                  : "别灰心，回看每轮的点评，再挑战一次就会顺很多。"}
            </p>
            {bestRec && (
              <p className="mt-1 text-xs text-muted-foreground">
                历史最佳：{bestRec.best}/{bestRec.total} 轮
              </p>
            )}
          </div>

          <div className="mt-6 space-y-2.5">
            {history.map((h) => {
              const t = scenario.turns[h.turn];
              const opt = t.options[h.chosen];
              const ok = !!opt.correct;
              const best = t.options.find((o) => o.correct);
              return (
                <div
                  key={h.turn}
                  className={cn(
                    "rounded-xl border p-3.5",
                    ok ? "border-[var(--ok)] bg-[var(--ok-soft)]" : "border-border",
                  )}
                >
                  <div className="flex items-start gap-2.5">
                    {ok ? (
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[var(--ok)]" />
                    ) : (
                      <XCircle className="mt-0.5 size-4 shrink-0 text-[var(--danger)]" />
                    )}
                    <div className="min-w-0 flex-1">
                      <p className="text-xs leading-relaxed text-muted-foreground">对方：{t.npc}</p>
                      <p className="mt-1 text-sm leading-snug font-medium">你：{opt.text}</p>
                      {!ok && best && (
                        <p className="mt-1 text-sm leading-snug">
                          <span className="font-semibold text-[var(--ok)]">更好的回应：</span>
                          {best.text}
                        </p>
                      )}
                      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                        {opt.feedback}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-2.5">
            <Button onClick={onRetry}>
              <RotateCcw /> 再聊一次
            </Button>
            <Button variant="outline" onClick={onExit}>
              换个场景
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="anim-fade-up mx-auto w-full max-w-3xl">
      {backButton}

      <div className="mb-5 flex items-center gap-1.5">
        {scenario.turns.map((_, i) => {
          const h = history[i];
          return (
            <span
              key={i}
              className={cn(
                "h-1.5 flex-1 rounded-full transition-colors",
                h ? (h.correct ? "bg-[var(--ok)]" : "bg-[var(--gold)]") : i === turnIdx ? "bg-primary" : "bg-secondary",
              )}
            />
          );
        })}
      </div>

      <div className="paper-card p-5 md:p-7">
        <p className="eyebrow">
          第 {turnIdx + 1} / {total} 轮 · {scenario.place}
        </p>

        {/* NPC bubble */}
        <div className="mt-4 flex items-start gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[var(--accent-soft)] text-primary">
            <Icon className="size-5" />
          </span>
          <div className="min-w-0 flex-1">
            <div className="rounded-2xl rounded-tl-sm bg-secondary p-4">
              <p className="text-[15px] leading-relaxed font-medium md:text-base">{turn.npc}</p>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{turn.npcZh}</p>
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => speech.speak(npcKey, turn.npc)}
                className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-soft)] px-3 py-1.5 text-xs font-semibold text-primary hover:brightness-95"
              >
                <Volume2 className="size-3.5" />
                {speech.speakingKey === npcKey ? "朗读中…（点击重播）" : "重播对方的话"}
              </button>
              <span className="text-[11px] text-muted-foreground">先听再选，注意语气与礼貌</span>
            </div>
          </div>
        </div>

        {/* Options */}
        <div className="mt-6 space-y-2.5">
          <p className="text-xs font-semibold text-muted-foreground">你会怎么回应？</p>
          {order.map((origIdx, displayIdx) => {
            const opt = turn.options[origIdx];
            const isAnswer = !!opt.correct;
            const isPicked = chosenOrder === displayIdx;
            const answered = phase === "feedback";
            return (
              <button
                key={origIdx}
                type="button"
                disabled={answered}
                onClick={() => choose(displayIdx)}
                className={cn(
                  "flex w-full items-start gap-3 rounded-xl border px-4 py-3 text-left transition-colors",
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
                <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-secondary text-xs font-semibold">
                  {String.fromCharCode(65 + displayIdx)}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm leading-snug font-medium md:text-[15px]">
                    {opt.text}
                  </span>
                  <span className="mt-0.5 block text-xs text-muted-foreground">{opt.zh}</span>
                </span>
                {answered && isAnswer && (
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[var(--ok)]" />
                )}
                {answered && isPicked && !isAnswer && (
                  <XCircle className="mt-0.5 size-4 shrink-0 text-[var(--danger)]" />
                )}
              </button>
            );
          })}
        </div>

        {/* Feedback */}
        {phase === "feedback" && selectedOption && (
          <div className="anim-fade-up mt-5 space-y-3">
            <div
              className={cn(
                "rounded-xl p-4 text-sm leading-relaxed",
                selectedCorrect ? "bg-[var(--ok-soft)]" : "bg-[var(--danger-soft)]",
              )}
            >
              <p className="flex items-center gap-1.5 font-semibold">
                {selectedCorrect ? (
                  <>
                    <CheckCircle2 className="size-4 text-[var(--ok)]" /> 回应得很得体
                  </>
                ) : (
                  <>
                    <XCircle className="size-4 text-[var(--danger)]" /> 这句不太合适
                  </>
                )}
              </p>
              <p className="mt-1.5">{selectedOption.feedback}</p>
            </div>
            {!selectedCorrect && correctOriginal >= 0 && (
              <div className="rounded-xl border border-[var(--ok)] bg-[var(--ok-soft)] p-4 text-sm leading-relaxed">
                <p className="text-xs font-semibold text-[var(--ok)]">更好的回应</p>
                <p className="mt-1 font-medium">{turn.options[correctOriginal].text}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {turn.options[correctOriginal].zh}
                </p>
              </div>
            )}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <p className="text-xs text-muted-foreground">
                已得到 {correctCount} / {total} 轮得体回应
              </p>
              <Button size="lg" onClick={next}>
                {turnIdx + 1 >= total ? "查看对话总结" : "继续对话"} <ArrowRight />
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
