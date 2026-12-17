export type VocabGrade = "know" | "fuzzy" | "forgot";

export type VocabProgress = {
  box: number;
  due: string;
  correct: number;
  wrong: number;
  lastSeen: string;
  countedDate: string;
};

export type TaskId = "vocab" | "reading" | "listening" | "output" | "dialogue";

export type DayRecord = {
  counts: Record<TaskId, number>;
  checkedIn: boolean;
  xp: number;
};

export type Settings = {
  ttsVoice: string | null;
  ttsRate: number;
};

export type ProgressState = {
  version: 1;
  xp: number;
  streak: number;
  bestStreak: number;
  lastCheckIn: string | null;
  days: Record<string, DayRecord>;
  vocab: Record<string, VocabProgress>;
  readings: Record<string, { best: number; total: number; doneAt: string }>;
  listenings: Record<string, { best: number; total: number; doneAt: string }>;
  speaking: Record<string, { doneAt: string }>;
  writing: Record<string, { doneAt: string; words: number }>;
  dialogues: Record<string, { best: number; total: number; doneAt: string }>;
  quests: Record<string, { stars: number; best: number; total: number; doneAt: string }>;
  drafts: Record<string, string>;
  achievements: Record<string, string>;
  settings: Settings;
};

export type DailyTaskDef = {
  id: TaskId;
  title: string;
  desc: string;
  target: number;
  href: string;
};

export const STORAGE_KEY = "lingoleap:progress:v1";

export const TASK_XP = 10;
export const CHECKIN_XP = 30;
export const MASTERED_BOX = 4;
/** Review interval in days for each mastery box (index = box). */
export const BOX_INTERVALS = [0, 1, 2, 4, 7, 15];

export const DAILY_TASKS: DailyTaskDef[] = [
  { id: "vocab", title: "词汇积累", desc: "学习或复习 10 个单词", target: 10, href: "#/vocab" },
  { id: "reading", title: "阅读理解", desc: "完成 1 篇阅读练习", target: 1, href: "#/read" },
  { id: "listening", title: "听力听写", desc: "完成 1 组听写练习", target: 1, href: "#/read?tab=listen" },
  { id: "output", title: "口语 / 写作", desc: "完成 1 次口语或写作练习", target: 1, href: "#/write" },
  { id: "dialogue", title: "情景对话", desc: "完成 1 个情景对话", target: 1, href: "#/talk" },
];

export const LEVEL_TITLES = [
  "初行者",
  "探路者",
  "语言学徒",
  "句法匠人",
  "表达新锐",
  "进阶学者",
  "双语行者",
  "词海领航",
  "语言大师",
  "传奇译匠",
];

/* ----------------------------- date helpers ----------------------------- */

export function dateStr(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function todayStr(): string {
  return dateStr(new Date());
}

export function parseDate(s: string): Date {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
}

export function addDays(s: string, n: number): string {
  const d = parseDate(s);
  d.setDate(d.getDate() + n);
  return dateStr(d);
}

export function diffDays(a: string, b: string): number {
  return Math.round((parseDate(a).getTime() - parseDate(b).getTime()) / 86400000);
}

const WEEKDAYS_ZH = ["星期日", "星期一", "星期二", "星期三", "星期四", "星期五", "星期六"];

export function formatDateZh(s: string): string {
  const d = parseDate(s);
  return `${d.getMonth() + 1}月${d.getDate()}日 · ${WEEKDAYS_ZH[d.getDay()]}`;
}

export function lastNDates(n: number, end = todayStr()): string[] {
  return Array.from({ length: n }, (_, i) => addDays(end, i - (n - 1)));
}

export function weekdayShort(s: string): string {
  return ["日", "一", "二", "三", "四", "五", "六"][parseDate(s).getDay()];
}

/* ------------------------------- levels --------------------------------- */

/** Total XP required to reach the given level (level 1 starts at 0). */
export function xpForLevel(level: number): number {
  return (100 * level * (level - 1)) / 2;
}

export function levelInfo(xp: number) {
  let level = 1;
  while (xp >= xpForLevel(level + 1)) level++;
  const cur = xpForLevel(level);
  const next = xpForLevel(level + 1);
  return {
    level,
    title: LEVEL_TITLES[Math.min(level - 1, LEVEL_TITLES.length - 1)],
    current: xp - cur,
    span: next - cur,
    nextTotal: next,
    percent: Math.min(100, Math.round(((xp - cur) / (next - cur)) * 100)),
  };
}

/* ------------------------------ base state ------------------------------ */

export function emptyCounts(): Record<TaskId, number> {
  return { vocab: 0, reading: 0, listening: 0, output: 0, dialogue: 0 };
}

export function emptyState(): ProgressState {
  return {
    version: 1,
    xp: 0,
    streak: 0,
    bestStreak: 0,
    lastCheckIn: null,
    days: {},
    vocab: {},
    readings: {},
    listenings: {},
    speaking: {},
    writing: {},
    dialogues: {},
    quests: {},
    drafts: {},
    achievements: {},
    settings: { ttsVoice: null, ttsRate: 0.9 },
  };
}

export function loadState(): ProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyState();
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    const base = emptyState();
    return {
      ...base,
      ...parsed,
      days: parsed.days ?? {},
      vocab: parsed.vocab ?? {},
      readings: parsed.readings ?? {},
      listenings: parsed.listenings ?? {},
      speaking: parsed.speaking ?? {},
      writing: parsed.writing ?? {},
      dialogues: parsed.dialogues ?? {},
      quests: parsed.quests ?? {},
      drafts: parsed.drafts ?? {},
      achievements: parsed.achievements ?? {},
      settings: { ...base.settings, ...(parsed.settings ?? {}) },
    };
  } catch {
    return emptyState();
  }
}

export function saveState(state: ProgressState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage may be unavailable (private mode); the session still works in memory.
  }
}

/* ----------------------------- day records ------------------------------ */

export function getDay(state: ProgressState, date: string): DayRecord {
  return state.days[date] ?? { counts: emptyCounts(), checkedIn: false, xp: 0 };
}

export function ensureDay(state: ProgressState, date: string): DayRecord {
  if (!state.days[date]) {
    state.days[date] = { counts: emptyCounts(), checkedIn: false, xp: 0 };
  }
  return state.days[date];
}

export function grantXp(state: ProgressState, date: string, amount: number): void {
  if (amount <= 0) return;
  state.xp += amount;
  ensureDay(state, date).xp += amount;
}

export function isTaskDone(day: DayRecord, task: DailyTaskDef): boolean {
  return (day.counts[task.id] ?? 0) >= task.target;
}

export function displayStreak(state: ProgressState, today = todayStr()): number {
  if (!state.lastCheckIn) return 0;
  if (state.lastCheckIn === today || diffDays(today, state.lastCheckIn) === 1) {
    return state.streak;
  }
  return 0;
}

/* --------------------------- vocabulary SRS ----------------------------- */

export function scheduleVocab(
  prev: VocabProgress | undefined,
  grade: VocabGrade,
  today: string,
): VocabProgress {
  const base: VocabProgress = prev ?? {
    box: 0,
    due: today,
    correct: 0,
    wrong: 0,
    lastSeen: today,
    countedDate: "",
  };
  const next: VocabProgress = { ...base, lastSeen: today };
  if (grade === "know") {
    next.correct += 1;
    next.box = Math.min(base.box + 1, BOX_INTERVALS.length - 1);
    next.due = addDays(today, BOX_INTERVALS[next.box]);
  } else if (grade === "fuzzy") {
    next.box = Math.max(base.box, 1);
    next.due = addDays(today, 1);
  } else {
    next.wrong += 1;
    next.box = 0;
    next.due = today;
  }
  return next;
}

export function isMastered(p: VocabProgress | undefined): boolean {
  return !!p && p.box >= MASTERED_BOX;
}

export function wordStatus(p: VocabProgress | undefined): "new" | "learning" | "mastered" {
  if (!p) return "new";
  return p.box >= MASTERED_BOX ? "mastered" : "learning";
}

/* ------------------------------- stats ---------------------------------- */

export type Stats = {
  tasksTotalDone: number;
  tasksDoneToday: number;
  checkins: number;
  masteredWords: number;
  wordsStarted: number;
  readings: number;
  listenings: number;
  dialogues: number;
  speaking: number;
  writing: number;
  questsCleared: number;
  threeStar: number;
  bestStreak: number;
  streak: number;
  level: number;
};

export function computeStats(state: ProgressState, today = todayStr()): Stats {
  let tasksTotalDone = 0;
  let checkins = 0;
  for (const date of Object.keys(state.days)) {
    const day = state.days[date];
    checkins += day.checkedIn ? 1 : 0;
    for (const t of DAILY_TASKS) {
      if (isTaskDone(day, t)) tasksTotalDone += 1;
    }
  }
  const day = getDay(state, today);
  const vocabList = Object.values(state.vocab);
  return {
    tasksTotalDone,
    tasksDoneToday: DAILY_TASKS.filter((t) => isTaskDone(day, t)).length,
    checkins,
    masteredWords: vocabList.filter((v) => v.box >= MASTERED_BOX).length,
    wordsStarted: vocabList.length,
    readings: Object.keys(state.readings).length,
    listenings: Object.keys(state.listenings).length,
    dialogues: Object.keys(state.dialogues).length,
    speaking: Object.keys(state.speaking).length,
    writing: Object.keys(state.writing).length,
    questsCleared: Object.keys(state.quests).length,
    threeStar: Object.values(state.quests).filter((q) => q.stars >= 3).length,
    bestStreak: state.bestStreak,
    streak: displayStreak(state, today),
    level: levelInfo(state.xp).level,
  };
}

/* ---------------------------- word-level diff --------------------------- */

export function normalizeWords(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[^a-z0-9'\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean);
}

export type DiffToken = { w: string; ok: boolean };

export function diffWords(
  target: string[],
  answer: string[],
): { target: DiffToken[]; answer: DiffToken[] } {
  const n = target.length;
  const m = answer.length;
  const dp: number[][] = Array.from({ length: n + 1 }, () => new Array<number>(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) {
    for (let j = m - 1; j >= 0; j--) {
      dp[i][j] = target[i] === answer[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    }
  }
  const tOk = new Array<boolean>(n).fill(false);
  const aOk = new Array<boolean>(m).fill(false);
  let i = 0;
  let j = 0;
  while (i < n && j < m) {
    if (target[i] === answer[j]) {
      tOk[i] = true;
      aOk[j] = true;
      i++;
      j++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      i++;
    } else {
      j++;
    }
  }
  return {
    target: target.map((w, k) => ({ w, ok: tOk[k] })),
    answer: answer.map((w, k) => ({ w, ok: aOk[k] })),
  };
}
