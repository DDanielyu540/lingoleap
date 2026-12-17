import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Clock,
  Headphones,
  Lightbulb,
  Play,
  RotateCcw,
  Turtle,
  XCircle,
} from "lucide-react";
import { PageIntro } from "@/components/PageIntro";
import { SpeechSettings } from "@/components/SpeechSettings";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { LISTENINGS, getListening, type ListeningSet } from "@/data/listening";
import { READINGS, getReading } from "@/data/reading";
import { navigate } from "@/hooks/useHashRoute";
import { useSpeech } from "@/hooks/useSpeech";
import { diffWords, normalizeWords } from "@/lib/progress";
import { useProgress } from "@/state/progress";
import { cn } from "@/lib/utils";

type ReadTab = "read" | "listen";

const DIFFICULTY_LABEL: Record<number, string> = { 1: "入门", 2: "进阶", 3: "挑战" };

function DifficultyDots({ level }: { level: number }) {
  return (
    <span className="flex items-center gap-1">
      {[1, 2, 3].map((n) => (
        <span
          key={n}
          className={cn("h-1.5 w-4 rounded-full", n <= level ? "bg-primary" : "bg-border")}
        />
      ))}
      <span className="ml-1 text-xs text-muted-foreground">{DIFFICULTY_LABEL[level]}</span>
    </span>
  );
}

export function ReadListenPage({ initialTab }: { initialTab?: string }) {
  const { state, finishReading } = useProgress();
  const speech = useSpeech();
  const [tab, setTab] = useState<ReadTab>(initialTab === "listen" ? "listen" : "read");

  const [readingId, setReadingId] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const [listeningId, setListeningId] = useState<string | null>(null);
  const [listenAttempt, setListenAttempt] = useState(0);

  useEffect(() => {
    setTab(initialTab === "listen" ? "listen" : "read");
  }, [initialTab]);

  const onTabChange = (v: string) => {
    const t: ReadTab = v === "listen" ? "listen" : "read";
    if (t === tab) return;
    speech.stop();
    setTab(t);
    navigate(t === "listen" ? "#/read?tab=listen" : "#/read");
  };

  const reading = readingId ? getReading(readingId) : undefined;

  const openReading = (id: string) => {
    setReadingId(id);
    setAnswers({});
    setSubmitted(false);
    window.scrollTo({ top: 0 });
  };

  const closeReading = () => {
    setReadingId(null);
    setAnswers({});
    setSubmitted(false);
    window.scrollTo({ top: 0 });
  };

  const answerCount = reading ? reading.questions.filter((_, i) => answers[i] !== undefined).length : 0;
  const allAnswered = reading ? answerCount === reading.questions.length : false;
  const readingScore = reading
    ? reading.questions.reduce((n, q, i) => n + (answers[i] === q.answer ? 1 : 0), 0)
    : 0;

  const submitReading = () => {
    if (!reading || submitted || !allAnswered) return;
    setSubmitted(true);
    finishReading(reading.id, readingScore, reading.questions.length);
  };

  const listening = listeningId ? getListening(listeningId) : undefined;

  return (
    <div>
      <PageIntro
        eyebrow="阅读与听力 · Reading & Listening"
        title="读得懂，也听得清"
        desc="雅思风格的短文阅读配详细中文解析；听力采用“听写 + 逐词对比”，把听不清的词一个个揪出来。"
        right={
          <div className="flex gap-2">
            {[
              { label: "阅读完成", value: `${Object.keys(state.readings).length}/${READINGS.length}` },
              { label: "听写完成", value: `${Object.keys(state.listenings).length}/${LISTENINGS.length}` },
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

      <Tabs value={tab} onValueChange={onTabChange}>
        <TabsList className="mb-5 h-10">
          <TabsTrigger value="read">
            <BookOpen className="size-4" /> 阅读理解
          </TabsTrigger>
          <TabsTrigger value="listen">
            <Headphones className="size-4" /> 听力听写
          </TabsTrigger>
        </TabsList>
      </Tabs>

      {/* ============================== Reading ============================== */}
      {tab === "read" && !reading && (
        <section className="anim-fade-up grid gap-4 md:grid-cols-3">
          {READINGS.map((r) => {
            const rec = state.readings[r.id];
            return (
              <button
                key={r.id}
                type="button"
                onClick={() => openReading(r.id)}
                className="paper-card group flex flex-col items-start gap-2 p-5 text-left transition-transform hover:-translate-y-0.5"
              >
                <div className="flex w-full items-center justify-between text-xs text-muted-foreground">
                  <span>{r.topic}</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="size-3.5" /> {r.minutes} 分钟
                  </span>
                </div>
                <h3 className="font-display text-xl leading-snug font-semibold">{r.title}</h3>
                <p className="text-sm text-muted-foreground">{r.titleZh}</p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  共 {r.paragraphs.length} 段 · {r.questions.length} 道单选题
                </p>
                <div className="mt-auto flex w-full items-center justify-between pt-3">
                  <DifficultyDots level={r.difficulty} />
                  {rec ? (
                    <span className="rounded-full bg-[var(--ok-soft)] px-2.5 py-0.5 text-xs font-medium text-[var(--ok)]">
                      最佳 {rec.best}/{rec.total}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary">
                      开始阅读
                      <ChevronRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </section>
      )}

      {tab === "read" && reading && (
        <div className="anim-fade-up space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={closeReading}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
            >
              <ArrowLeft className="size-4" /> 返回文章列表
            </button>
            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <span>{reading.topic}</span>
              <DifficultyDots level={reading.difficulty} />
              <span className="inline-flex items-center gap-1">
                <Clock className="size-3.5" /> 建议 {reading.minutes} 分钟
              </span>
            </div>
          </div>

          <article className="paper-card p-6 md:p-9">
            <h2 className="font-display text-2xl font-semibold tracking-tight md:text-3xl">
              {reading.title}
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">{reading.titleZh}</p>
            <div className="mt-6 space-y-4 border-t border-border pt-6">
              {reading.paragraphs.map((p, i) => (
                <p
                  key={i}
                  className="font-display text-[17px] leading-8 text-foreground/90 md:text-lg md:leading-9"
                >
                  {p}
                </p>
              ))}
            </div>
          </article>

          <section className="paper-card p-6 md:p-8">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-semibold">
                阅读理解 · {reading.questions.length} 题
              </h3>
              <span className="text-xs text-muted-foreground">
                {submitted
                  ? `答对 ${readingScore} / ${reading.questions.length}`
                  : `已作答 ${answerCount} / ${reading.questions.length}`}
              </span>
            </div>

            <ol className="mt-5 space-y-6">
              {reading.questions.map((q, qi) => {
                const picked = answers[qi];
                const isCorrect = picked === q.answer;
                return (
                  <li key={qi}>
                    <p className="flex gap-2 text-[15px] leading-relaxed font-semibold">
                      <span className="text-primary">{qi + 1}.</span> {q.q}
                    </p>
                    <div className="mt-3 grid gap-2">
                      {q.options.map((opt, oi) => {
                        const isPicked = picked === oi;
                        const isAnswer = oi === q.answer;
                        return (
                          <button
                            key={oi}
                            type="button"
                            disabled={submitted}
                            onClick={() => setAnswers((a) => ({ ...a, [qi]: oi }))}
                            className={cn(
                              "flex items-start gap-2.5 rounded-xl border px-3.5 py-2.5 text-left text-sm transition-colors",
                              !submitted &&
                                (isPicked
                                  ? "border-primary bg-[var(--accent-soft)] font-medium"
                                  : "cursor-pointer border-border hover:border-primary hover:bg-[var(--accent-soft)]"),
                              submitted && isAnswer && "border-[var(--ok)] bg-[var(--ok-soft)]",
                              submitted &&
                                isPicked &&
                                !isAnswer &&
                                "border-[var(--danger)] bg-[var(--danger-soft)]",
                              submitted && !isAnswer && !isPicked && "border-border opacity-60",
                            )}
                          >
                            <span
                              className={cn(
                                "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border text-[11px] font-semibold",
                                !submitted && isPicked
                                  ? "border-primary bg-primary text-primary-foreground"
                                  : "border-border text-muted-foreground",
                              )}
                            >
                              {String.fromCharCode(65 + oi)}
                            </span>
                            <span className="flex-1">{opt}</span>
                            {submitted && isAnswer && (
                              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[var(--ok)]" />
                            )}
                            {submitted && isPicked && !isAnswer && (
                              <XCircle className="mt-0.5 size-4 shrink-0 text-[var(--danger)]" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                    {submitted && (
                      <div
                        className={cn(
                          "anim-fade-up mt-3 rounded-xl p-3.5 text-sm leading-relaxed",
                          isCorrect ? "bg-[var(--ok-soft)]" : "bg-[var(--danger-soft)]",
                        )}
                      >
                        <p className="font-semibold">
                          {isCorrect
                            ? "回答正确"
                            : `正确答案：${String.fromCharCode(65 + q.answer)}`}
                        </p>
                        <p className="mt-1 text-muted-foreground">{q.explain}</p>
                      </div>
                    )}
                  </li>
                );
              })}
            </ol>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
              {submitted ? (
                <>
                  <div>
                    <p className="font-display text-xl font-semibold">
                      得分 {readingScore} / {reading.questions.length}
                    </p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {readingScore === reading.questions.length
                        ? "全对！这篇你已经完全读透了。"
                        : readingScore >= reading.questions.length - 1
                          ? "很接近满分，看看错题解析再巩固一下。"
                          : "对照解析回看原文，找出答案所在的句子。"}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    <Button
                      variant="outline"
                      onClick={() => {
                        setAnswers({});
                        setSubmitted(false);
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                    >
                      <RotateCcw /> 再做一次
                    </Button>
                    <Button onClick={closeReading}>
                      换一篇阅读 <ArrowRight />
                    </Button>
                  </div>
                </>
              ) : (
                <>
                  <p className="text-xs text-muted-foreground">
                    {allAnswered
                      ? "全部作答完成，提交后立即出分与解析。"
                      : `还有 ${reading.questions.length - answerCount} 题未作答`}
                  </p>
                  <Button size="lg" disabled={!allAnswered} onClick={submitReading}>
                    提交答案
                  </Button>
                </>
              )}
            </div>
          </section>
        </div>
      )}

      {/* ============================== Listening ============================== */}
      {tab === "listen" && !listening && (
        <section className="anim-fade-up">
          <SpeechSettings className="mb-5" />
          <div className="grid gap-4 md:grid-cols-3">
            {LISTENINGS.map((l) => {
              const rec = state.listenings[l.id];
              return (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => {
                    setListenAttempt((a) => a + 1);
                    setListeningId(l.id);
                    window.scrollTo({ top: 0 });
                  }}
                  className="paper-card group flex flex-col items-start gap-2 p-5 text-left transition-transform hover:-translate-y-0.5"
                >
                  <div className="flex w-full items-center justify-between text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5">
                      <Headphones className="size-3.5" /> {l.sentences.length} 句听写
                    </span>
                  </div>
                  <h3 className="font-display text-xl leading-snug font-semibold">{l.title}</h3>
                  <p className="text-sm text-muted-foreground">{l.titleZh}</p>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{l.scene}</p>
                  <div className="mt-auto flex w-full items-center justify-between pt-3">
                    <DifficultyDots level={l.difficulty} />
                    {rec ? (
                      <span className="rounded-full bg-[var(--ok-soft)] px-2.5 py-0.5 text-xs font-medium text-[var(--ok)]">
                        最佳 {rec.best}/{rec.total} 句
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary">
                        开始听写
                        <ChevronRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
          <div className="paper-card mt-5 flex items-start gap-3 p-4 text-sm leading-relaxed text-muted-foreground">
            <Lightbulb className="mt-0.5 size-4 shrink-0 text-primary" />
            <p>
              听写方法：先完整听 1–2 遍，把听到的词写下来再核对。标绿的词听对了，标红的词是遗漏或多写的。
              不区分大小写与标点，数字可以直接写阿拉伯数字。
            </p>
          </div>
        </section>
      )}

      {tab === "listen" && listening && (
        <DictationRunner
          key={`${listening.id}-${listenAttempt}`}
          set={listening}
          onExit={() => {
            speech.stop();
            setListeningId(null);
            window.scrollTo({ top: 0 });
          }}
          onRetry={() => setListenAttempt((a) => a + 1)}
        />
      )}
    </div>
  );
}

/* ----------------------------- Dictation runner ----------------------------- */

type SentenceResult = { exact: boolean; answer: string };

function DictationRunner({
  set,
  onExit,
  onRetry,
}: {
  set: ListeningSet;
  onExit: () => void;
  onRetry: () => void;
}) {
  const { finishListening } = useProgress();
  const speech = useSpeech();
  const total = set.sentences.length;
  const [index, setIndex] = useState(0);
  const [input, setInput] = useState("");
  const [phase, setPhase] = useState<"input" | "checked">("input");
  const [results, setResults] = useState<SentenceResult[]>([]);
  const [done, setDone] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const sentence = set.sentences[index];
  const targetWords = useMemo(() => normalizeWords(sentence.en), [sentence.en]);
  const answerWords = useMemo(() => normalizeWords(input), [input]);
  const diff = useMemo(() => diffWords(targetWords, answerWords), [targetWords, answerWords]);
  const exact =
    diff.answer.length === diff.target.length && diff.answer.every((t) => t.ok);

  const playKey = `listen-${set.id}-${index}-n`;
  const slowKey = `listen-${set.id}-${index}-s`;

  // Auto-play each new sentence once the user is inside a session.
  useEffect(() => {
    speech.speak(`listen-${set.id}-${index}-n`, sentence.en);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  const check = () => {
    if (phase !== "input") return;
    speech.stop();
    setPhase("checked");
  };

  const next = () => {
    const res = [...results, { exact, answer: input }];
    setResults(res);
    if (index + 1 >= total) {
      finishListening(set.id, res.filter((r) => r.exact).length, total);
      setDone(true);
    } else {
      setInput("");
      setPhase("input");
      setIndex(index + 1);
    }
  };

  if (done) {
    const exactCount = results.filter((r) => r.exact).length;
    return (
      <div className="anim-fade-up mx-auto w-full max-w-2xl">
        <div className="paper-card anim-pop p-6 md:p-8">
          <div className="text-center">
            <p className="eyebrow">
              {set.title} · 听写完成
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold">
              {exactCount}
              <span className="text-lg font-normal text-muted-foreground"> / {total} 句完全听对</span>
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              {exactCount === total
                ? "太棒了，整组全部听对！可以试试慢速以外的方式挑战自己。"
                : "没听对的句子列在下面，回听一遍再写一次，进步最快。"}
            </p>
          </div>
          <div className="mt-6 space-y-2.5">
            {set.sentences.map((s, i) => {
              const r = results[i];
              const ok = !!r?.exact;
              return (
                <div
                  key={i}
                  className={cn(
                    "flex items-start gap-3 rounded-xl border p-3.5",
                    ok ? "border-[var(--ok)] bg-[var(--ok-soft)]" : "border-border",
                  )}
                >
                  {ok ? (
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[var(--ok)]" />
                  ) : (
                    <XCircle className="mt-0.5 size-4 shrink-0 text-[var(--danger)]" />
                  )}
                  <div className="min-w-0">
                    <p className="text-sm leading-relaxed font-medium">{s.en}</p>
                    {r && !ok && (
                      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                        你的听写：{r.answer.trim() || "（未作答）"}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-2.5">
            <Button onClick={onRetry}>
              <RotateCcw /> 再听一遍
            </Button>
            <Button variant="outline" onClick={onExit}>
              返回听写列表
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="anim-fade-up mx-auto w-full max-w-2xl">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onExit}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
        >
          <ArrowLeft className="size-4" /> 返回听写列表
        </button>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Headphones className="size-4" />
          <span className="font-medium text-foreground">{set.title}</span>
          <span>· {set.titleZh}</span>
        </div>
      </div>

      <div className="mb-5 flex items-center gap-1.5">
        {set.sentences.map((_, i) => {
          const r = results[i];
          return (
            <span
              key={i}
              className={cn(
                "h-1.5 flex-1 rounded-full transition-colors",
                r
                  ? r.exact
                    ? "bg-[var(--ok)]"
                    : "bg-[var(--gold)]"
                  : i === index
                    ? "bg-primary"
                    : "bg-secondary",
              )}
            />
          );
        })}
      </div>

      <div className="paper-card p-6 md:p-8">
        <p className="eyebrow text-center">
          第 {index + 1} / {total} 句 · 听写
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => speech.speak(playKey, sentence.en)}
            className="inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
          >
            <Play className="size-4" />
            {speech.speakingKey === playKey ? "正在朗读…" : "播放句子"}
          </button>
          <button
            type="button"
            onClick={() => speech.speak(slowKey, sentence.en, { rate: 0.55 })}
            className="inline-flex h-12 items-center gap-2 rounded-full border border-border bg-background px-5 text-sm font-semibold transition-colors hover:bg-secondary"
          >
            <Turtle className="size-4" />
            {speech.speakingKey === slowKey ? "慢速朗读中…" : "慢速 0.55×"}
          </button>
        </div>
        <p className="mt-2.5 text-center text-xs text-muted-foreground">
          可反复播放，听清了再写
        </p>

        {!speech.supported && (
          <div className="mt-5 rounded-xl bg-secondary p-4">
            <p className="text-xs font-medium text-muted-foreground">
              当前浏览器不支持语音朗读，请对照原文完成输入：
            </p>
            <p className="font-display mt-1 text-base">{sentence.en}</p>
          </div>
        )}

        <form
          className="mt-5"
          onSubmit={(e) => {
            e.preventDefault();
            if (phase === "input") check();
            else next();
          }}
        >
          <label htmlFor="dictation-input" className="sr-only">
            输入你听到的句子
          </label>
          <Input
            id="dictation-input"
            ref={inputRef}
            autoFocus
            value={input}
            readOnly={phase === "checked"}
            onChange={(e) => setInput(e.target.value)}
            placeholder="听到什么就写什么，不用管大小写和标点"
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="off"
            spellCheck={false}
            className={cn(
              "h-12 bg-background text-base",
              phase === "checked" &&
                (exact ? "border-[var(--ok)]" : "border-[var(--danger)]"),
            )}
          />
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-muted-foreground">
              {phase === "input"
                ? "写完按 Enter 或点击右侧按钮核对"
                : "按 Enter 继续，对照下面的原文回听一遍效果更好"}
            </span>
            {phase === "input" ? (
              <Button type="submit" size="lg">
                核对答案
              </Button>
            ) : (
              <Button type="submit" size="lg">
                {index + 1 >= total ? "查看本次结果" : "下一句"} <ArrowRight />
              </Button>
            )}
          </div>
        </form>

        {phase === "checked" && (
          <div className="anim-fade-up mt-5 space-y-4">
            <div
              className={cn(
                "flex items-start gap-2.5 rounded-xl p-3.5 text-sm font-medium",
                exact ? "bg-[var(--ok-soft)] text-[var(--ok)]" : "bg-[var(--danger-soft)] text-[var(--danger)]",
              )}
            >
              {exact ? (
                <CheckCircle2 className="mt-0.5 size-4 shrink-0" />
              ) : (
                <XCircle className="mt-0.5 size-4 shrink-0" />
              )}
              <span>
                {exact
                  ? "完全正确！这句话的每个词都听出来了。"
                  : answerWords.length === 0
                    ? "这次没有输入内容，对照原文再听一遍吧。"
                    : "还有出入，对照下面的对比找出漏掉或多写的词。"}
              </span>
            </div>

            <div className="space-y-3 rounded-xl border border-border bg-background p-4 md:p-5">
              <p className="eyebrow">逐词对比</p>
              <div>
                <p className="mb-1.5 text-[11px] font-medium text-muted-foreground">原文</p>
                <p className="flex flex-wrap gap-x-1.5 gap-y-1.5 text-[15px] leading-relaxed md:text-base">
                  {diff.target.map((t, i) => (
                    <span
                      key={i}
                      className={cn("rounded px-1 py-0.5", t.ok ? "word-ok" : "word-missing")}
                    >
                      {t.w}
                    </span>
                  ))}
                </p>
              </div>
              <div>
                <p className="mb-1.5 text-[11px] font-medium text-muted-foreground">你的听写</p>
                {diff.answer.length ? (
                  <p className="flex flex-wrap gap-x-1.5 gap-y-1.5 text-[15px] leading-relaxed md:text-base">
                    {diff.answer.map((t, i) => (
                      <span
                        key={i}
                        className={cn("rounded px-1 py-0.5", t.ok ? "word-ok" : "word-bad")}
                      >
                        {t.w}
                      </span>
                    ))}
                  </p>
                ) : (
                  <p className="text-sm text-muted-foreground">（未作答）</p>
                )}
              </div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-border pt-3 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <span className="word-ok rounded px-1.5 py-0.5">正确</span> 听对的词
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="word-missing rounded px-1.5 py-0.5">遗漏</span> 漏听的词
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="word-bad rounded px-1.5 py-0.5">错误</span> 多写或写错的词
                </span>
              </div>
            </div>

            <div className="rounded-xl bg-secondary p-4">
              <p className="text-xs font-medium text-muted-foreground">参考译文</p>
              <p className="mt-1 text-sm leading-relaxed">{sentence.zh}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
