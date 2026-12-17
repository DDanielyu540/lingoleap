import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { toast } from "sonner";
import { ACHIEVEMENTS } from "@/data/achievements";
import {
  CHECKIN_XP,
  DAILY_TASKS,
  TASK_XP,
  computeStats,
  diffDays,
  displayStreak,
  emptyState,
  ensureDay,
  getDay,
  grantXp,
  isTaskDone,
  levelInfo,
  loadState,
  saveState,
  scheduleVocab,
  todayStr,
  type DailyTaskDef,
  type DayRecord,
  type ProgressState,
  type Settings,
  type Stats,
  type VocabGrade,
} from "@/lib/progress";

export type TaskView = { def: DailyTaskDef; count: number; done: boolean };

type Mutation = (
  draft: ProgressState,
  today: string,
  notify: (title: string, desc?: string) => void,
) => void;

type ProgressContextValue = {
  state: ProgressState;
  today: string;
  day: DayRecord;
  tasks: TaskView[];
  stats: Stats;
  level: ReturnType<typeof levelInfo>;
  streak: number;
  checkedInToday: boolean;
  allTasksDone: boolean;
  gradeVocab: (wordId: string, grade: VocabGrade) => void;
  finishReading: (id: string, score: number, total: number) => void;
  finishListening: (id: string, exact: number, total: number) => void;
  finishSpeaking: (id: string) => void;
  finishWriting: (id: string, words: number) => void;
  saveDraft: (id: string, text: string) => void;
  finishDialogue: (id: string, correct: number, total: number) => void;
  finishQuest: (id: string, stars: number, correct: number, total: number) => void;
  checkIn: () => void;
  updateSettings: (patch: Partial<Settings>) => void;
  resetProgress: () => void;
};

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ProgressState>(() => loadState());
  const stateRef = useRef(state);
  stateRef.current = state;

  useEffect(() => {
    saveState(state);
  }, [state]);

  const run = useCallback((mutate: Mutation) => {
    const prev = stateRef.current;
    const today = todayStr();
    const draft = structuredClone(prev);
    ensureDay(draft, today);

    const notices: { title: string; desc?: string }[] = [];
    const notify = (title: string, desc?: string) => {
      notices.push({ title, desc });
    };
    const beforeDone = DAILY_TASKS.map((t) => isTaskDone(getDay(prev, today), t));
    const beforeLevel = levelInfo(prev.xp).level;

    mutate(draft, today, notify);

    DAILY_TASKS.forEach((t, i) => {
      if (!beforeDone[i] && isTaskDone(getDay(draft, today), t)) {
        grantXp(draft, today, TASK_XP);
        notices.push({ title: `每日任务达成：${t.title}`, desc: `+${TASK_XP} XP` });
      }
    });

    const stats = computeStats(draft, today);
    for (const a of ACHIEVEMENTS) {
      if (!draft.achievements[a.id] && a.test(stats)) {
        draft.achievements[a.id] = today;
        notices.push({ title: `成就解锁：${a.title}`, desc: a.desc });
      }
    }

    const afterLevel = levelInfo(draft.xp);
    if (afterLevel.level > beforeLevel) {
      notices.push({
        title: `升级啦！Lv.${afterLevel.level} · ${afterLevel.title}`,
        desc: "继续保持，向下一级出发",
      });
    }

    stateRef.current = draft;
    setState(draft);
    for (const n of notices) {
      toast.success(n.title, { description: n.desc });
    }
  }, []);

  const gradeVocab = useCallback(
    (wordId: string, grade: VocabGrade) => {
      run((d, today) => {
        const rec = scheduleVocab(d.vocab[wordId], grade, today);
        if (rec.countedDate !== today) {
          rec.countedDate = today;
          d.days[today].counts.vocab += 1;
          grantXp(d, today, grade === "know" ? 2 : grade === "fuzzy" ? 1 : 0);
        }
        d.vocab[wordId] = rec;
      });
    },
    [run],
  );

  const finishReading = useCallback(
    (id: string, score: number, total: number) => {
      run((d, today, notify) => {
        d.days[today].counts.reading += 1;
        const prev = d.readings[id];
        if (!prev) {
          const gain = Math.max(4, Math.round((score / total) * 15));
          grantXp(d, today, gain);
          notify("阅读练习完成", `答对 ${score}/${total} 题 · +${gain} XP`);
        } else if (score > prev.best) {
          grantXp(d, today, 3);
          notify("刷新了最佳成绩！", `答对 ${score}/${total} 题 · +3 XP`);
        } else {
          notify("阅读练习完成", `答对 ${score}/${total} 题`);
        }
        d.readings[id] = {
          best: Math.max(prev?.best ?? 0, score),
          total,
          doneAt: today,
        };
      });
    },
    [run],
  );

  const finishListening = useCallback(
    (id: string, exact: number, total: number) => {
      run((d, today, notify) => {
        d.days[today].counts.listening += 1;
        const prev = d.listenings[id];
        if (!prev) {
          const gain = Math.max(4, Math.round((exact / total) * 12));
          grantXp(d, today, gain);
          notify("听写练习完成", `完整听对 ${exact}/${total} 句 · +${gain} XP`);
        } else if (exact > prev.best) {
          grantXp(d, today, 3);
          notify("刷新了最佳成绩！", `完整听对 ${exact}/${total} 句 · +3 XP`);
        } else {
          notify("听写练习完成", `完整听对 ${exact}/${total} 句`);
        }
        d.listenings[id] = {
          best: Math.max(prev?.best ?? 0, exact),
          total,
          doneAt: today,
        };
      });
    },
    [run],
  );

  const finishSpeaking = useCallback(
    (id: string) => {
      run((d, today, notify) => {
        d.days[today].counts.output += 1;
        if (!d.speaking[id]) {
          grantXp(d, today, 8);
          notify("口语练习完成", "+8 XP");
        } else {
          notify("口语练习完成", "保持开口的节奏，表达会越来越顺");
        }
        d.speaking[id] = { doneAt: today };
      });
    },
    [run],
  );

  const finishWriting = useCallback(
    (id: string, words: number) => {
      run((d, today, notify) => {
        d.days[today].counts.output += 1;
        if (!d.writing[id]) {
          grantXp(d, today, 8);
          notify("写作练习完成", `共 ${words} 词 · +8 XP`);
        } else {
          notify("写作练习完成", `共 ${words} 词，每一次重写都在进步`);
        }
        d.writing[id] = { doneAt: today, words };
      });
    },
    [run],
  );

  const saveDraft = useCallback((id: string, text: string) => {
    const prev = stateRef.current;
    if ((prev.drafts[id] ?? "") === text) return;
    const next = { ...prev, drafts: { ...prev.drafts, [id]: text } };
    stateRef.current = next;
    setState(next);
  }, []);

  const finishDialogue = useCallback(
    (id: string, correct: number, total: number) => {
      run((d, today, notify) => {
        d.days[today].counts.dialogue += 1;
        const prev = d.dialogues[id];
        if (!prev) {
          const gain = 8 + (correct === total ? 4 : 0);
          grantXp(d, today, gain);
          notify("情景对话完成", `答对 ${correct}/${total} 轮 · +${gain} XP`);
        } else if (correct > prev.best) {
          grantXp(d, today, 3);
          notify("刷新了最佳成绩！", `答对 ${correct}/${total} 轮 · +3 XP`);
        } else {
          notify("情景对话完成", `答对 ${correct}/${total} 轮`);
        }
        d.dialogues[id] = {
          best: Math.max(prev?.best ?? 0, correct),
          total,
          doneAt: today,
        };
      });
    },
    [run],
  );

  const finishQuest = useCallback(
    (id: string, stars: number, correct: number, total: number) => {
      run((d, today, notify) => {
        const prev = d.quests[id];
        const prevStars = prev?.stars ?? 0;
        if (!prev) {
          const gain = 15 + stars * 5;
          grantXp(d, today, gain);
          notify("关卡通过！", `获得 ${stars} 星 · +${gain} XP`);
        } else if (stars > prevStars) {
          const gain = (stars - prevStars) * 5;
          grantXp(d, today, gain);
          notify("星级提升！", `${prevStars} 星 → ${stars} 星 · +${gain} XP`);
        } else {
          notify("关卡通过！", `获得 ${stars} 星`);
        }
        d.quests[id] = {
          stars: Math.max(prevStars, stars),
          best: Math.max(prev?.best ?? 0, correct),
          total,
          doneAt: today,
        };
      });
    },
    [run],
  );

  const checkIn = useCallback(() => {
    const cur = stateRef.current;
    const today = todayStr();
    const day = getDay(cur, today);
    if (day.checkedIn) return;
    const remaining = DAILY_TASKS.filter((t) => !isTaskDone(day, t)).length;
    if (remaining > 0) {
      toast("还不能打卡", { description: `还有 ${remaining} 项每日任务未完成，去完成它们吧` });
      return;
    }
    run((d, t, notify) => {
      const dd = d.days[t];
      if (dd.checkedIn) return;
      dd.checkedIn = true;
      if (d.lastCheckIn && diffDays(t, d.lastCheckIn) === 1) d.streak += 1;
      else if (d.lastCheckIn === t) {
        // already checked in today; keep streak
      } else d.streak = 1;
      d.lastCheckIn = t;
      d.bestStreak = Math.max(d.bestStreak, d.streak);
      grantXp(d, t, CHECKIN_XP);
      notify(`打卡成功！已连续打卡 ${d.streak} 天`, `+${CHECKIN_XP} XP`);
    });
  }, [run]);

  const updateSettings = useCallback((patch: Partial<Settings>) => {
    const prev = stateRef.current;
    const next = { ...prev, settings: { ...prev.settings, ...patch } };
    stateRef.current = next;
    setState(next);
  }, []);

  const resetProgress = useCallback(() => {
    const next = emptyState();
    stateRef.current = next;
    setState(next);
    toast.success("学习进度已重置", { description: "所有打卡记录与练习数据已清空" });
  }, []);

  const today = todayStr();
  const day = getDay(state, today);
  const tasks: TaskView[] = DAILY_TASKS.map((def) => ({
    def,
    count: day.counts[def.id] ?? 0,
    done: (day.counts[def.id] ?? 0) >= def.target,
  }));
  const stats = computeStats(state, today);
  const level = levelInfo(state.xp);
  const streak = displayStreak(state, today);
  const checkedInToday = day.checkedIn;
  const allTasksDone = tasks.every((t) => t.done);

  const value = useMemo<ProgressContextValue>(
    () => ({
      state,
      today,
      day,
      tasks,
      stats,
      level,
      streak,
      checkedInToday,
      allTasksDone,
      gradeVocab,
      finishReading,
      finishListening,
      finishSpeaking,
      finishWriting,
      saveDraft,
      finishDialogue,
      finishQuest,
      checkIn,
      updateSettings,
      resetProgress,
    }),
    [
      state,
      today,
      day,
      tasks,
      stats,
      level,
      streak,
      checkedInToday,
      allTasksDone,
      gradeVocab,
      finishReading,
      finishListening,
      finishSpeaking,
      finishWriting,
      saveDraft,
      finishDialogue,
      finishQuest,
      checkIn,
      updateSettings,
      resetProgress,
    ],
  );

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress(): ProgressContextValue {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error("useProgress must be used within ProgressProvider");
  return ctx;
}
