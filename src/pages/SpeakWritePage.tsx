import { useEffect, useRef, useState } from "react";
import {
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Lightbulb,
  Mic,
  PenLine,
  RotateCcw,
  Timer,
  Volume2,
} from "lucide-react";
import { PageIntro } from "@/components/PageIntro";
import { ProgressRing } from "@/components/ProgressRing";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { SPEAKING_PROMPTS, getSpeakingPrompt, type SpeakingPrompt } from "@/data/speaking";
import { WRITING_PROMPTS, getWritingPrompt, type WritingPrompt } from "@/data/writing";
import { useSpeech } from "@/hooks/useSpeech";
import { useProgress } from "@/state/progress";
import { cn } from "@/lib/utils";

function fmt(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

function countWords(text: string): number {
  return text
    .trim()
    .split(/\s+/)
    .filter((w) => /[A-Za-z0-9]/.test(w)).length;
}

type SwTab = "speak" | "write";

export function SpeakWritePage({ initialTab }: { initialTab?: string }) {
  const { state } = useProgress();
  const [tab, setTab] = useState<SwTab>(initialTab === "write" ? "write" : "speak");
  const [speakId, setSpeakId] = useState(SPEAKING_PROMPTS[0].id);
  const [writeId, setWriteId] = useState(WRITING_PROMPTS[0].id);

  const speakPrompt = getSpeakingPrompt(speakId) ?? SPEAKING_PROMPTS[0];
  const writePrompt = getWritingPrompt(writeId) ?? WRITING_PROMPTS[0];

  return (
    <div>
      <PageIntro
        eyebrow="口语与写作 · Speaking & Writing"
        title="开口说，动笔写"
        desc="口语按雅思 Part 1 / 2 / 3 练习：先倒计时作答，再对照示范回答与高分表达；写作提供思路提示、自查清单、句型与高分范文，草稿自动保存。"
        right={
          <div className="flex gap-2">
            {[
              { label: "口语练习", value: `${Object.keys(state.speaking).length}/${SPEAKING_PROMPTS.length}` },
              { label: "写作练习", value: `${Object.keys(state.writing).length}/${WRITING_PROMPTS.length}` },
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

      <Tabs value={tab} onValueChange={(v) => setTab(v as SwTab)}>
        <TabsList className="mb-5 h-10">
          <TabsTrigger value="speak">
            <Mic className="size-4" /> 口语练习
          </TabsTrigger>
          <TabsTrigger value="write">
            <PenLine className="size-4" /> 写作练习
          </TabsTrigger>
        </TabsList>
      </Tabs>

      {/* ============================== Speaking ============================== */}
      {tab === "speak" && (
        <div className="grid gap-5 lg:grid-cols-[260px_minmax(0,1fr)]">
          <aside className="hidden lg:block">
            <SpeakingList speakId={speakId} onSelect={setSpeakId} />
          </aside>
          <div className="min-w-0">
            <div className="scrollbar-none -mx-1 mb-4 flex gap-2 overflow-x-auto px-1 pb-1 lg:hidden">
              {SPEAKING_PROMPTS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setSpeakId(p.id)}
                  className={cn(
                    "shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
                    p.id === speakId
                      ? "border-transparent bg-primary text-primary-foreground"
                      : "border-border bg-background text-muted-foreground",
                  )}
                >
                  {p.part} · {p.topic.split(" · ")[0]}
                  {state.speaking[p.id] ? " ✓" : ""}
                </button>
              ))}
            </div>
            <SpeakingDetail key={speakPrompt.id} prompt={speakPrompt} />
          </div>
        </div>
      )}

      {/* ============================== Writing =============================== */}
      {tab === "write" && (
        <div className="grid gap-5 lg:grid-cols-[260px_minmax(0,1fr)]">
          <aside className="hidden lg:block">
            <WritingList writeId={writeId} onSelect={setWriteId} />
          </aside>
          <div className="min-w-0">
            <div className="scrollbar-none -mx-1 mb-4 flex gap-2 overflow-x-auto px-1 pb-1 lg:hidden">
              {WRITING_PROMPTS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setWriteId(p.id)}
                  className={cn(
                    "shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
                    p.id === writeId
                      ? "border-transparent bg-primary text-primary-foreground"
                      : "border-border bg-background text-muted-foreground",
                  )}
                >
                  Task {p.task} · {p.title}
                  {state.writing[p.id] ? " ✓" : ""}
                </button>
              ))}
            </div>
            <WritingDetail key={writePrompt.id} prompt={writePrompt} />
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------------------------- Speaking list ---------------------------- */

const SPEAKING_PARTS: SpeakingPrompt["part"][] = ["Part 1", "Part 2", "Part 3"];

function SpeakingList({
  speakId,
  onSelect,
}: {
  speakId: string;
  onSelect: (id: string) => void;
}) {
  const { state } = useProgress();
  return (
    <div className="space-y-4">
      {SPEAKING_PARTS.map((part) => (
        <div key={part}>
          <p className="mb-1.5 px-1 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
            {part}
          </p>
          <div className="space-y-1.5">
            {SPEAKING_PROMPTS.filter((p) => p.part === part).map((p) => {
              const active = p.id === speakId;
              const done = !!state.speaking[p.id];
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => onSelect(p.id)}
                  className={cn(
                    "flex w-full items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-sm transition-colors",
                    active
                      ? "border-primary bg-[var(--accent-soft)] font-semibold text-primary"
                      : "border-border bg-background hover:border-primary",
                  )}
                >
                  <span className="truncate">{p.topic}</span>
                  {done && <CheckCircle2 className="size-4 shrink-0 text-[var(--ok)]" />}
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

/* --------------------------- Speaking detail --------------------------- */

function SpeakingDetail({ prompt }: { prompt: SpeakingPrompt }) {
  const { state, finishSpeaking } = useProgress();
  const speech = useSpeech();
  const doneRec = state.speaking[prompt.id];

  const [phase, setPhase] = useState<"idle" | "prep" | "speak" | "done">("idle");
  const [left, setLeft] = useState(0);
  const [showModel, setShowModel] = useState(false);

  useEffect(() => {
    if (phase !== "prep" && phase !== "speak") return;
    const t = window.setInterval(() => setLeft((l) => Math.max(0, l - 1)), 1000);
    return () => window.clearInterval(t);
  }, [phase]);

  useEffect(() => {
    if (phase === "prep" && left <= 0) {
      setPhase("speak");
      setLeft(prompt.speakSec);
    } else if (phase === "speak" && left <= 0) {
      setPhase("done");
    }
  }, [phase, left, prompt.speakSec]);

  const start = () => {
    if (prompt.prepSec > 0) {
      setPhase("prep");
      setLeft(prompt.prepSec);
    } else {
      setPhase("speak");
      setLeft(prompt.speakSec);
    }
  };

  const modelKey = `model-${prompt.id}`;

  return (
    <div className="paper-card anim-fade-up p-6 md:p-8">
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-primary px-2.5 py-0.5 text-[11px] font-semibold text-primary-foreground">
          {prompt.part}
        </span>
        <span className="text-xs text-muted-foreground">{prompt.topic}</span>
        {doneRec && (
          <span className="ml-auto rounded-full bg-[var(--ok-soft)] px-2.5 py-0.5 text-xs font-medium text-[var(--ok)]">
            已练习
          </span>
        )}
      </div>

      <h2 className="font-display mt-3 text-xl leading-snug font-semibold md:text-2xl">
        {prompt.question}
      </h2>

      {prompt.points && (
        <ul className="mt-4 space-y-1.5 rounded-xl bg-secondary p-4 text-sm">
          <li className="text-xs font-semibold text-muted-foreground">You should say:</li>
          {prompt.points.map((pt, i) => (
            <li key={i} className="flex items-start gap-2 leading-relaxed">
              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
              {pt}
            </li>
          ))}
        </ul>
      )}

      <div className="mt-5">
        {phase === "idle" && (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-background p-4">
            <div className="flex items-center gap-2.5 text-sm">
              <Timer className="size-5 text-primary" />
              <span>
                {prompt.prepSec > 0
                  ? `准备 ${prompt.prepSec} 秒 + 作答 ${prompt.speakSec} 秒`
                  : `作答 ${prompt.speakSec} 秒`}
              </span>
            </div>
            <Button onClick={start}>
              <Timer className="size-4" />
              {prompt.prepSec > 0 ? "开始准备倒计时" : "开始作答倒计时"}
            </Button>
          </div>
        )}

        {(phase === "prep" || phase === "speak") && (
          <div className="flex flex-wrap items-center gap-5 rounded-2xl border border-border bg-background p-4">
            <ProgressRing
              value={
                phase === "prep"
                  ? (1 - left / prompt.prepSec) * 100
                  : (1 - left / prompt.speakSec) * 100
              }
              size={96}
              stroke={8}
              className={phase === "prep" ? "text-[var(--gold)]" : "text-primary"}
            >
              <span className="font-display text-xl leading-none font-semibold tabular-nums">
                {fmt(left)}
              </span>
              <span className="mt-1 text-[10px] text-muted-foreground">
                {phase === "prep" ? "准备中" : "作答中"}
              </span>
            </ProgressRing>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold">
                {phase === "prep"
                  ? "准备时间：快速构思 2–3 个要点"
                  : "现在开始作答：大声说出来，像在考官面前一样"}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                {phase === "prep"
                  ? "时间一到会自动进入作答计时，也可以提前开始。"
                  : "说完可以提前结束，然后对照示范回答。"}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {phase === "prep" ? (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      setPhase("speak");
                      setLeft(prompt.speakSec);
                    }}
                  >
                    跳过准备，直接作答
                  </Button>
                ) : (
                  <Button size="sm" variant="outline" onClick={() => setPhase("done")}>
                    说完了，提前结束
                  </Button>
                )}
              </div>
            </div>
          </div>
        )}

        {phase === "done" && (
          <div className="flex flex-wrap items-center gap-2.5 rounded-2xl border border-[var(--accent-line)] bg-[var(--accent-soft)] p-4">
            <p className="min-w-0 flex-1 text-sm font-medium">
              计时结束！对照示范回答，看看哪些表达可以借来用。
            </p>
            <Button size="sm" variant="outline" onClick={() => setShowModel(true)}>
              查看示范回答
            </Button>
            <Button size="sm" variant="ghost" onClick={start}>
              <RotateCcw className="size-3.5" /> 再练一次
            </Button>
          </div>
        )}
      </div>

      <div className="mt-5 rounded-xl bg-secondary p-4 text-sm leading-relaxed">
        <p className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
          <Lightbulb className="size-3.5" /> 答题提示
        </p>
        <p className="mt-1.5">{prompt.tip}</p>
      </div>

      <div className="mt-4 rounded-xl border border-border p-4">
        <p className="text-xs font-semibold text-muted-foreground">高分表达</p>
        <ul className="mt-2.5 space-y-2.5">
          {prompt.phrases.map((ph, i) => (
            <li key={i}>
              <div className="flex items-start justify-between gap-2">
                <p className="text-sm leading-snug font-medium">{ph.en}</p>
                <button
                  type="button"
                  aria-label="朗读表达"
                  onClick={() => speech.speak(`phrase-${prompt.id}-${i}`, ph.en)}
                  className="shrink-0 text-primary hover:opacity-70"
                >
                  <Volume2 className="size-4" />
                </button>
              </div>
              <p className="mt-0.5 text-xs text-muted-foreground">{ph.zh}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-4">
        <Button variant="outline" onClick={() => setShowModel((v) => !v)}>
          {showModel ? "收起示范回答" : "查看示范回答"}
          <ChevronDown className={cn("size-4 transition-transform", showModel && "rotate-180")} />
        </Button>
        {showModel && (
          <div className="anim-fade-up mt-3 rounded-xl border border-border bg-background p-4 md:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-semibold text-muted-foreground">
                示范回答 · 约 {countWords(prompt.modelAnswer)} 词
              </p>
              <button
                type="button"
                onClick={() => speech.speak(modelKey, prompt.modelAnswer)}
                className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-soft)] px-3 py-1.5 text-xs font-semibold text-primary hover:brightness-95"
              >
                <Volume2 className="size-3.5" />
                {speech.speakingKey === modelKey ? "朗读中…" : "听示范回答"}
              </button>
            </div>
            <p className="font-display mt-3 text-[15px] leading-8 md:text-base">
              {prompt.modelAnswer}
            </p>
          </div>
        )}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
        <p className="text-xs text-muted-foreground">
          完成一次计时练习后，点右侧按钮记入今日「口语 / 写作」任务。
        </p>
        <Button onClick={() => finishSpeaking(prompt.id)}>
          <Check className="size-4" /> {doneRec ? "再记录一次练习" : "完成本次练习"}
        </Button>
      </div>
    </div>
  );
}

/* ----------------------------- Writing list ----------------------------- */

function WritingList({
  writeId,
  onSelect,
}: {
  writeId: string;
  onSelect: (id: string) => void;
}) {
  const { state } = useProgress();
  return (
    <div>
      <p className="mb-1.5 px-1 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
        写作题目
      </p>
      <div className="space-y-1.5">
        {WRITING_PROMPTS.map((p) => {
          const active = p.id === writeId;
          const done = !!state.writing[p.id];
          const hasDraft = !!state.drafts[p.id]?.trim();
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => onSelect(p.id)}
              className={cn(
                "flex w-full items-start justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-sm transition-colors",
                active
                  ? "border-primary bg-[var(--accent-soft)] font-semibold text-primary"
                  : "border-border bg-background hover:border-primary",
              )}
            >
              <span className="min-w-0">
                <span className="block text-[11px] font-medium tracking-wide opacity-70">
                  Task {p.task} · {p.minWords} 词
                </span>
                <span className="mt-0.5 block leading-snug">{p.title}</span>
                {hasDraft && !done && (
                  <span className="mt-1 block text-[11px] font-normal text-muted-foreground">
                    有未提交的草稿
                  </span>
                )}
              </span>
              {done && <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[var(--ok)]" />}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ---------------------------- Writing detail ---------------------------- */

function WritingDetail({ prompt }: { prompt: WritingPrompt }) {
  const { state, finishWriting, saveDraft } = useProgress();
  const doneRec = state.writing[prompt.id];

  const [text, setText] = useState(() => state.drafts[prompt.id] ?? "");
  const textRef = useRef(text);
  const saveTimer = useRef<number | null>(null);
  const [checks, setChecks] = useState<boolean[]>(() => prompt.checklist.map(() => false));
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);
  const [showEssay, setShowEssay] = useState(false);

  const words = countWords(text);

  useEffect(() => {
    if (!running) return;
    const t = window.setInterval(() => setElapsed((e) => e + 1), 1000);
    return () => window.clearInterval(t);
  }, [running]);

  // Flush the draft when leaving this prompt (unmount) or the page.
  useEffect(() => {
    return () => {
      if (saveTimer.current) window.clearTimeout(saveTimer.current);
      saveDraft(prompt.id, textRef.current);
    };
  }, [prompt.id, saveDraft]);

  const onChangeText = (v: string) => {
    setText(v);
    textRef.current = v;
    if (!running && elapsed === 0 && v.trim().length > 0) setRunning(true);
    if (saveTimer.current) window.clearTimeout(saveTimer.current);
    saveTimer.current = window.setTimeout(() => {
      saveDraft(prompt.id, textRef.current);
      saveTimer.current = null;
    }, 600);
  };

  const flushSave = () => {
    if (saveTimer.current) {
      window.clearTimeout(saveTimer.current);
      saveTimer.current = null;
    }
    saveDraft(prompt.id, textRef.current);
  };

  const finish = () => {
    flushSave();
    setRunning(false);
    finishWriting(prompt.id, countWords(textRef.current));
  };

  return (
    <div className="paper-card anim-fade-up p-6 md:p-8">
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-primary px-2.5 py-0.5 text-[11px] font-semibold text-primary-foreground">
          Task {prompt.task}
        </span>
        <span className="font-display text-lg font-semibold">{prompt.title}</span>
        <div className="ml-auto flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-2.5 py-1">
            <Clock className="size-3.5" /> 建议 {prompt.minutes} 分钟
          </span>
          <span className="rounded-full bg-secondary px-2.5 py-1">不少于 {prompt.minWords} 词</span>
          {doneRec && (
            <span className="rounded-full bg-[var(--ok-soft)] px-2.5 py-1 font-medium text-[var(--ok)]">
              已完成
            </span>
          )}
        </div>
      </div>

      <p className="mt-4 rounded-xl bg-secondary p-4 text-sm leading-relaxed whitespace-pre-line">
        {prompt.prompt}
      </p>

      {prompt.table && (
        <div className="mt-4 overflow-x-auto rounded-xl border border-border">
          <table className="w-full border-collapse text-sm">
            <caption className="px-4 pt-3 pb-1 text-left text-xs font-semibold text-muted-foreground">
              {prompt.table.caption}
            </caption>
            <thead>
              <tr>
                {prompt.table.rows[0].map((h, i) => (
                  <th key={i} className="border-b border-border bg-secondary px-4 py-2.5 text-left font-semibold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {prompt.table.rows.slice(1).map((row, ri) => (
                <tr key={ri} className="border-b border-border last:border-b-0">
                  {row.map((cell, ci) => (
                    <td key={ci} className={cn("px-4 py-2.5", ci === 0 && "font-medium")}>
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-border p-4">
          <p className="text-xs font-semibold text-muted-foreground">写作思路</p>
          <ol className="mt-2.5 space-y-2 text-sm leading-relaxed">
            {prompt.tips.map((t, i) => (
              <li key={i} className="flex gap-2">
                <span className="font-display font-semibold text-primary">{i + 1}.</span>
                <span>{t}</span>
              </li>
            ))}
          </ol>
        </div>
        <div className="rounded-xl border border-border p-4">
          <p className="text-xs font-semibold text-muted-foreground">交稿前自查清单</p>
          <ul className="mt-2.5 space-y-2.5">
            {prompt.checklist.map((c, i) => (
              <li key={i}>
                <label className="flex cursor-pointer items-start gap-2.5 text-sm leading-snug">
                  <input
                    type="checkbox"
                    checked={checks[i] ?? false}
                    onChange={() =>
                      setChecks((arr) => arr.map((v, k) => (k === i ? !v : v)))
                    }
                    className="mt-0.5 size-4 shrink-0 accent-[var(--site-accent)]"
                  />
                  <span className={cn(checks[i] && "text-muted-foreground line-through")}>{c}</span>
                </label>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-5 rounded-xl border border-border bg-background p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm font-semibold">我的作文</p>
          <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1 tabular-nums">
              <Timer className="size-3.5" /> {fmt(elapsed)}
            </span>
            {running ? (
              <button
                type="button"
                onClick={() => setRunning(false)}
                className="rounded-full bg-secondary px-2.5 py-1 font-medium hover:text-foreground"
              >
                暂停计时
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setRunning(true)}
                className="rounded-full bg-secondary px-2.5 py-1 font-medium hover:text-foreground"
              >
                开始计时
              </button>
            )}
            <span>草稿自动保存</span>
          </div>
        </div>
        <Textarea
          value={text}
          onChange={(e) => onChangeText(e.target.value)}
          placeholder="在这里写下你的作文…"
          aria-label="作文输入区"
          className="font-display mt-3 min-h-[260px] resize-y bg-background text-[15px] leading-7"
        />
        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span
            className={cn(
              "tabular-nums",
              words >= prompt.minWords ? "font-semibold text-[var(--ok)]" : "text-muted-foreground",
            )}
          >
            {words} / {prompt.minWords} 词
            {words >= prompt.minWords ? " · 字数已达标" : ` · 还差 ${prompt.minWords - words} 词`}
          </span>
          <Button onClick={finish} disabled={words < 40}>
            <Check className="size-4" /> {doneRec ? "保存并记录本次练习" : "完成写作练习"}
          </Button>
        </div>
        {words < 40 && (
          <p className="mt-1.5 text-xs text-muted-foreground">
            至少写满 40 词后即可提交记录，草稿会一直保留在本机。
          </p>
        )}
      </div>

      <div className="mt-4 rounded-xl border border-border p-4">
        <p className="text-xs font-semibold text-muted-foreground">可直接借用的句型</p>
        <ul className="mt-2.5 space-y-2.5">
          {prompt.phrases.map((ph, i) => (
            <li key={i}>
              <p className="text-sm leading-snug font-medium">{ph.en}</p>
              <p className="mt-0.5 text-xs text-muted-foreground">{ph.zh}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-4">
        <Button variant="outline" onClick={() => setShowEssay((v) => !v)}>
          {showEssay ? "收起高分范文" : "查看高分范文"}
          <ChevronDown className={cn("size-4 transition-transform", showEssay && "rotate-180")} />
        </Button>
        {showEssay && (
          <div className="anim-fade-up mt-3 rounded-xl border border-border bg-background p-4 md:p-5">
            <p className="text-xs font-semibold text-muted-foreground">
              高分范文 · 约 {countWords(prompt.modelEssay)} 词
            </p>
            <div className="mt-3 space-y-3">
              {prompt.modelEssay.split("\n\n").map((para, i) => (
                <p key={i} className="font-display text-[15px] leading-8 md:text-base">
                  {para}
                </p>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
