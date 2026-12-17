import { useEffect, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Lightbulb,
  RotateCcw,
  Search,
  Volume2,
  X,
  XCircle,
} from "lucide-react";
import { PageIntro } from "@/components/PageIntro";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { VOCAB, VOCAB_TOPICS, getWord } from "@/data/vocab";
import { useSpeech } from "@/hooks/useSpeech";
import type { ProgressState, VocabGrade } from "@/lib/progress";
import { buildVocabQueue, vocabDueIds, vocabMasteredIds, vocabNewIds } from "@/lib/vocabQueue";
import { useProgress } from "@/state/progress";
import { cn } from "@/lib/utils";

type Mode = "study" | "quiz" | "bank";

type StudySession = {
  queue: string[];
  index: number;
  flipped: boolean;
  results: { know: number; fuzzy: number; forgot: number };
  done: boolean;
};

type QuizQuestion = {
  wordId: string;
  direction: "en2zh" | "zh2en";
  optionTexts: string[];
  answer: number;
};

type QuizSession = {
  questions: QuizQuestion[];
  index: number;
  selected: number | null;
  correct: number;
  done: boolean;
};

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function buildQuiz(state: ProgressState): QuizQuestion[] {
  const queue = buildVocabQueue(state, 10);
  return queue.map((wordId, i) => {
    const word = getWord(wordId)!;
    const direction: "en2zh" | "zh2en" = i % 2 === 0 ? "en2zh" : "zh2en";
    const field = direction === "en2zh" ? "meaning" : "word";
    const distractors: string[] = [];
    for (const o of shuffle(VOCAB)) {
      if (o.id === wordId) continue;
      if (o[field] !== word[field] && !distractors.includes(o[field])) distractors.push(o[field]);
      if (distractors.length === 3) break;
    }
    const optionTexts = shuffle([word[field], ...distractors]);
    return {
      wordId,
      direction,
      optionTexts,
      answer: optionTexts.indexOf(word[field]),
    };
  });
}

const STATUS_META: Record<string, { label: string; className: string }> = {
  new: { label: "新词", className: "bg-secondary text-muted-foreground" },
  learning: { label: "学习中", className: "bg-[var(--gold-soft)] text-foreground" },
  mastered: { label: "已掌握", className: "bg-[var(--accent-soft)] text-primary" },
};

export function VocabPage() {
  const { state, gradeVocab } = useProgress();
  const speech = useSpeech();
  const [mode, setMode] = useState<Mode>("study");
  const [study, setStudy] = useState<StudySession | null>(null);
  const [quiz, setQuiz] = useState<QuizSession | null>(null);
  const [topic, setTopic] = useState("全部");
  const [query, setQuery] = useState("");

  const mastered = vocabMasteredIds(state).length;
  const due = vocabDueIds(state).length;
  const fresh = vocabNewIds(state).length;

  const startStudy = () =>
    setStudy({
      queue: buildVocabQueue(state, 10),
      index: 0,
      flipped: false,
      results: { know: 0, fuzzy: 0, forgot: 0 },
      done: false,
    });

  const startQuiz = () =>
    setQuiz({ questions: buildQuiz(state), index: 0, selected: null, correct: 0, done: false });

  const grade = (g: VocabGrade) => {
    if (!study || study.done || !study.flipped) return;
    const id = study.queue[study.index];
    gradeVocab(id, g);
    const results = { ...study.results, [g]: study.results[g] + 1 };
    const nextIndex = study.index + 1;
    if (nextIndex >= study.queue.length) {
      setStudy({ ...study, results, done: true });
    } else {
      setStudy({ ...study, index: nextIndex, flipped: false, results });
    }
  };

  useEffect(() => {
    if (mode !== "study" || !study || study.done) return;
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      if (el && ["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName)) return;
      if (e.code === "Space") {
        e.preventDefault();
        setStudy((s) => (s && !s.flipped ? { ...s, flipped: true } : s));
      } else if (study.flipped && e.key === "1") grade("forgot");
      else if (study.flipped && e.key === "2") grade("fuzzy");
      else if (study.flipped && e.key === "3") grade("know");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const answerQuiz = (i: number) => {
    if (!quiz || quiz.selected !== null || quiz.done) return;
    const q = quiz.questions[quiz.index];
    const isCorrect = i === q.answer;
    gradeVocab(q.wordId, isCorrect ? "know" : "forgot");
    setQuiz({ ...quiz, selected: i, correct: quiz.correct + (isCorrect ? 1 : 0) });
  };

  const nextQuiz = () => {
    if (!quiz) return;
    const nextIndex = quiz.index + 1;
    if (nextIndex >= quiz.questions.length) setQuiz({ ...quiz, done: true });
    else setQuiz({ ...quiz, index: nextIndex, selected: null });
  };

  const filteredWords = VOCAB.filter((w) => {
    const okTopic = topic === "全部" || w.topic === topic;
    const q = query.trim().toLowerCase();
    const okQuery = q === "" || w.word.toLowerCase().includes(q) || w.meaning.toLowerCase().includes(q);
    return okTopic && okQuery;
  });

  return (
    <div>
      <PageIntro
        eyebrow="词汇积累 · Vocabulary"
        title="把学术词汇变成你的底气"
        desc="间隔重复记忆：答对的词会隔得更久再出现，不确定或答错的词会更快回到你面前。每天 10 个词，稳稳积累。"
        right={
          <div className="flex gap-2">
            {[
              { label: "已掌握", value: `${mastered}/${VOCAB.length}` },
              { label: "待复习", value: `${due}` },
              { label: "新词", value: `${fresh}` },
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

      <Tabs value={mode} onValueChange={(v) => setMode(v as Mode)}>
        <TabsList className="mb-5 h-10">
          <TabsTrigger value="study">卡片学习</TabsTrigger>
          <TabsTrigger value="quiz">快速自测</TabsTrigger>
          <TabsTrigger value="bank">词库</TabsTrigger>
        </TabsList>
      </Tabs>

      {/* ----------------------------- Study mode ----------------------------- */}
      {mode === "study" && !study && (
        <section className="paper-card anim-fade-up mx-auto max-w-2xl p-6 md:p-8">
          <h2 className="font-display text-xl font-semibold">卡片学习 · 一组 10 个词</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            先看单词回忆释义，再翻转卡片核对；然后诚实地选择“忘记 / 模糊 / 认识”。
            今日待复习 <span className="font-semibold text-foreground">{due}</span> 个，新词{" "}
            <span className="font-semibold text-foreground">{fresh}</span> 个。
          </p>
          <div className="mt-5 grid gap-2.5 sm:grid-cols-3">
            {[
              { k: "忘记", d: "回到起点，今天还会再见到它", cls: "text-[var(--danger)]" },
              { k: "模糊", d: "明天再复习一次巩固记忆", cls: "text-[var(--gold)]" },
              { k: "认识", d: "进入下一个记忆盒，间隔更长", cls: "text-primary" },
            ].map((r) => (
              <div key={r.k} className="rounded-xl border border-border bg-background p-3.5">
                <p className={cn("text-sm font-semibold", r.cls)}>{r.k}</p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{r.d}</p>
              </div>
            ))}
          </div>
          <div className="mt-6">
            <Button size="lg" onClick={startStudy}>
              开始学习这一组 <ArrowRight />
            </Button>
          </div>
        </section>
      )}

      {mode === "study" && study && !study.done && (() => {
        const word = getWord(study.queue[study.index]);
        if (!word) return null;
        return (
          <div className="anim-fade-up mx-auto w-full max-w-xl">
            <div className="mb-3 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setStudy(null)}
                className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-foreground"
              >
                <X className="size-3.5" /> 结束本组
              </button>
              <span className="text-xs tabular-nums text-muted-foreground">
                第 {study.index + 1} / {study.queue.length} 张
              </span>
            </div>
            <div className="mb-4 h-1.5 overflow-hidden rounded-full bg-secondary">
              <div
                className="h-full rounded-full bg-primary transition-[width]"
                style={{ width: `${(study.index / study.queue.length) * 100}%` }}
              />
            </div>

            <div className="flip-scene h-[352px]">
              <div className={cn("flip-inner", study.flipped && "is-flipped")}>
                {/* Front */}
                <div
                  onClick={() => setStudy({ ...study, flipped: true })}
                  className="flip-face paper-card flex cursor-pointer flex-col items-center justify-center gap-4 p-8 text-center select-none"
                >
                  <span className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-muted-foreground">
                    {word.topic}
                  </span>
                  <h2 className="font-display text-4xl font-semibold tracking-tight md:text-5xl">
                    {word.word}
                  </h2>
                  <p className="text-base text-muted-foreground">{word.phonetic}</p>
                  <button
                    type="button"
                    aria-label={`朗读 ${word.word}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      speech.speak(word.id, word.word, { rate: 0.85 });
                    }}
                    className="flex size-10 items-center justify-center rounded-full border border-border bg-background text-primary hover:bg-[var(--accent-soft)]"
                  >
                    <Volume2 className="size-4" />
                  </button>
                  <p className="mt-1 text-xs text-muted-foreground">点击卡片翻转 · 空格键</p>
                </div>
                {/* Back */}
                <div
                  onClick={() => setStudy({ ...study, flipped: false })}
                  className="flip-face flip-back paper-card flex cursor-pointer flex-col gap-3.5 p-7 select-none"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-2xl font-semibold">{word.word}</h3>
                    <span className="text-sm text-muted-foreground">{word.phonetic}</span>
                  </div>
                  <p className="text-lg font-semibold text-primary">{word.meaning}</p>
                  <div className="rounded-xl bg-secondary p-4">
                    <p className="text-base leading-relaxed">{word.example}</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                      {word.exampleZh}
                    </p>
                  </div>
                  <p className="mt-auto text-center text-xs text-muted-foreground">
                    在下方选择你的掌握程度
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-5">
              {!study.flipped ? (
                <Button
                  size="lg"
                  className="w-full"
                  onClick={() => setStudy({ ...study, flipped: true })}
                >
                  翻转查看释义 <span className="text-xs opacity-70">（空格）</span>
                </Button>
              ) : (
                <div className="grid grid-cols-3 gap-2.5">
                  <button
                    type="button"
                    onClick={() => grade("forgot")}
                    className="flex flex-col items-center gap-0.5 rounded-xl border border-[var(--danger)] bg-[var(--danger-soft)] px-3 py-3 text-sm font-semibold text-[var(--danger)] transition-transform hover:-translate-y-0.5"
                  >
                    忘记 <span className="text-[11px] font-normal opacity-70">按 1</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => grade("fuzzy")}
                    className="flex flex-col items-center gap-0.5 rounded-xl border border-[var(--gold)] bg-[var(--gold-soft)] px-3 py-3 text-sm font-semibold transition-transform hover:-translate-y-0.5"
                  >
                    模糊 <span className="text-[11px] font-normal opacity-70">按 2</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => grade("know")}
                    className="flex flex-col items-center gap-0.5 rounded-xl bg-primary px-3 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
                  >
                    认识 <span className="text-[11px] font-normal opacity-70">按 3</span>
                  </button>
                </div>
              )}
            </div>
            <p className="mt-3 text-center text-xs text-muted-foreground">
              键盘：空格翻转 · 1 忘记 · 2 模糊 · 3 认识
            </p>
          </div>
        );
      })()}

      {mode === "study" && study?.done && (
        <section className="paper-card anim-pop mx-auto max-w-2xl p-6 text-center md:p-8">
          <p className="eyebrow">本组完成</p>
          <h2 className="font-display mt-2 text-2xl font-semibold">这一组 10 个词已经过了一遍</h2>
          <div className="mx-auto mt-5 grid max-w-md grid-cols-3 gap-2.5">
            <div className="rounded-xl bg-[var(--danger-soft)] p-3.5">
              <p className="font-display text-2xl font-semibold text-[var(--danger)]">
                {study.results.forgot}
              </p>
              <p className="mt-0.5 text-xs text-muted-foreground">忘记</p>
            </div>
            <div className="rounded-xl bg-[var(--gold-soft)] p-3.5">
              <p className="font-display text-2xl font-semibold text-[var(--gold)]">
                {study.results.fuzzy}
              </p>
              <p className="mt-0.5 text-xs text-muted-foreground">模糊</p>
            </div>
            <div className="rounded-xl bg-[var(--accent-soft)] p-3.5">
              <p className="font-display text-2xl font-semibold text-primary">
                {study.results.know}
              </p>
              <p className="mt-0.5 text-xs text-muted-foreground">认识</p>
            </div>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            当前已掌握 {vocabMasteredIds(state).length}/{VOCAB.length} 个单词，待复习{" "}
            {vocabDueIds(state).length} 个。
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-2.5">
            <Button onClick={startStudy}>
              <RotateCcw /> 再来一组
            </Button>
            <Button
              variant="outline"
              onClick={() => {
                setQuiz(buildQuizSession());
                setMode("quiz");
              }}
            >
              换自测模式
            </Button>
            <Button variant="ghost" onClick={() => setStudy(null)}>
              返回概览
            </Button>
          </div>
        </section>
      )}

      {/* ------------------------------ Quiz mode ------------------------------ */}
      {mode === "quiz" && !quiz && (
        <section className="paper-card anim-fade-up mx-auto max-w-2xl p-6 md:p-8">
          <h2 className="font-display text-xl font-semibold">快速自测 · 10 道词义选择题</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            中英混合出题：一半看英文选释义，一半看释义选单词。答对记为“认识”，答错会回到记忆盒起点，
            下次更早再见到它。
          </p>
          <div className="mt-6">
            <Button size="lg" onClick={startQuiz}>
              开始自测 <ArrowRight />
            </Button>
          </div>
        </section>
      )}

      {mode === "quiz" && quiz && !quiz.done && (() => {
        const q = quiz.questions[quiz.index];
        const word = getWord(q.wordId);
        if (!word) return null;
        const answered = quiz.selected !== null;
        return (
          <div className="anim-fade-up mx-auto w-full max-w-2xl">
            <div className="mb-3 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setQuiz(null)}
                className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-foreground"
              >
                <X className="size-3.5" /> 退出自测
              </button>
              <span className="text-xs tabular-nums text-muted-foreground">
                第 {quiz.index + 1} / {quiz.questions.length} 题 · 已答对 {quiz.correct}
              </span>
            </div>
            <div className="mb-4 h-1.5 overflow-hidden rounded-full bg-secondary">
              <div
                className="h-full rounded-full bg-primary transition-[width]"
                style={{ width: `${((quiz.index + (answered ? 1 : 0)) / quiz.questions.length) * 100}%` }}
              />
            </div>

            <div className="paper-card p-6 md:p-8">
              <p className="eyebrow text-center">
                {q.direction === "en2zh" ? "选出正确的中文释义" : "选出对应的英文单词"}
              </p>
              <div className="mt-4 text-center">
                {q.direction === "en2zh" ? (
                  <>
                    <h2 className="font-display text-4xl font-semibold tracking-tight">
                      {word.word}
                    </h2>
                    <p className="mt-2 flex items-center justify-center gap-1.5 text-muted-foreground">
                      {word.phonetic}
                      <button
                        type="button"
                        aria-label={`朗读 ${word.word}`}
                        onClick={() => speech.speak(word.id, word.word, { rate: 0.85 })}
                        className="text-primary hover:opacity-70"
                      >
                        <Volume2 className="size-4" />
                      </button>
                    </p>
                  </>
                ) : (
                  <p className="font-display text-2xl font-semibold text-primary md:text-3xl">
                    {word.meaning}
                  </p>
                )}
              </div>

              <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
                {q.optionTexts.map((opt, i) => {
                  const isAnswer = i === q.answer;
                  const isPicked = quiz.selected === i;
                  return (
                    <button
                      key={i}
                      type="button"
                      disabled={answered}
                      onClick={() => answerQuiz(i)}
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
                      {answered && isAnswer && <CheckCircle2 className="size-4 shrink-0 text-[var(--ok)]" />}
                      {answered && isPicked && !isAnswer && (
                        <XCircle className="size-4 shrink-0 text-[var(--danger)]" />
                      )}
                    </button>
                  );
                })}
              </div>

              {answered && (
                <div className="anim-fade-up mt-5 rounded-xl bg-secondary p-4">
                  <p className="text-sm">
                    <span className="font-display font-semibold">{word.word}</span>{" "}
                    <span className="text-muted-foreground">{word.phonetic}</span> · {word.meaning}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {word.example}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">{word.exampleZh}</p>
                  <div className="mt-4 flex justify-end">
                    <Button onClick={nextQuiz}>
                      {quiz.index + 1 >= quiz.questions.length ? "查看结果" : "下一题"} <ArrowRight />
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        );
      })()}

      {mode === "quiz" && quiz?.done && (
        <section className="paper-card anim-pop mx-auto max-w-2xl p-6 text-center md:p-8">
          <p className="eyebrow">自测完成</p>
          <h2 className="font-display mt-2 text-3xl font-semibold">
            {quiz.correct}
            <span className="text-lg text-muted-foreground"> / {quiz.questions.length}</span>
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            {quiz.correct === quiz.questions.length
              ? "全部答对！这些词正在变成你的长期记忆。"
              : quiz.correct >= quiz.questions.length * 0.6
                ? "表现不错！答错的词已经回到复习队列，很快会再见到它们。"
                : "没关系，错词会更快回到你面前，多来几轮就记住了。"}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-2.5">
            <Button onClick={startQuiz}>
              <RotateCcw /> 再测一组
            </Button>
            <Button
              variant="outline"
              onClick={() => {
                setStudy(buildStudySession());
                setMode("study");
              }}
            >
              回到卡片学习
            </Button>
            <Button variant="ghost" onClick={() => setQuiz(null)}>
              返回概览
            </Button>
          </div>
        </section>
      )}

      {/* ------------------------------ Bank mode ------------------------------ */}
      {mode === "bank" && (
        <section className="anim-fade-up">
          <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="scrollbar-none flex gap-1.5 overflow-x-auto pb-1">
              {["全部", ...VOCAB_TOPICS].map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTopic(t)}
                  className={cn(
                    "shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
                    topic === t
                      ? "border-transparent bg-primary text-primary-foreground"
                      : "border-border bg-background text-muted-foreground hover:text-foreground",
                  )}
                >
                  {t}
                </button>
              ))}
            </div>
            <div className="relative md:w-64">
              <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="搜索单词或释义"
                className="h-9 bg-background pl-9"
                aria-label="搜索单词或释义"
              />
            </div>
          </div>
          <p className="mb-3 text-xs text-muted-foreground">
            共 {filteredWords.length} 个词 · 新词 {fresh} · 学习中 {VOCAB.length - mastered - fresh} · 已掌握 {mastered}
          </p>
          <div className="grid gap-3 lg:grid-cols-2">
            {filteredWords.map((w) => {
              const p = state.vocab[w.id];
              const status = !p ? "new" : p.box >= 4 ? "mastered" : "learning";
              const meta = STATUS_META[status];
              return (
                <div key={w.id} className="paper-card flex items-start gap-3 p-4">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline gap-x-2">
                      <span className="font-display text-lg font-semibold">{w.word}</span>
                      <span className="text-xs text-muted-foreground">{w.phonetic}</span>
                    </div>
                    <p className="mt-0.5 text-sm">{w.meaning}</p>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                      {w.example}
                    </p>
                  </div>
                  <div className="flex shrink-0 flex-col items-end gap-1.5">
                    <span className={cn("rounded-full px-2 py-0.5 text-[11px] font-medium", meta.className)}>
                      {meta.label}
                    </span>
                    <button
                      type="button"
                      aria-label={`朗读 ${w.word}`}
                      onClick={() => speech.speak(w.id, w.word, { rate: 0.85 })}
                      className="flex size-8 items-center justify-center rounded-full border border-border text-primary hover:bg-[var(--accent-soft)]"
                    >
                      <Volume2 className="size-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
          {filteredWords.length === 0 && (
            <div className="paper-card mt-2 flex flex-col items-center gap-2 p-10 text-center text-sm text-muted-foreground">
              <Lightbulb className="size-5" />
              没有匹配的单词，换个关键词或主题试试。
            </div>
          )}
        </section>
      )}
    </div>
  );

  function buildStudySession(): StudySession {
    return {
      queue: buildVocabQueue(state, 10),
      index: 0,
      flipped: false,
      results: { know: 0, fuzzy: 0, forgot: 0 },
      done: false,
    };
  }

  function buildQuizSession(): QuizSession {
    return { questions: buildQuiz(state), index: 0, selected: null, correct: 0, done: false };
  }
}
