import {
  BookOpen,
  CalendarCheck,
  Crown,
  Flag,
  Flame,
  Footprints,
  Gem,
  Headphones,
  Medal,
  MessagesSquare,
  Mic,
  PenLine,
  Sprout,
  Star,
  TreeDeciduous,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { Stats } from "@/lib/progress";
import { QUEST_LEVELS } from "./quests";

export type Achievement = {
  id: string;
  title: string;
  desc: string;
  icon: LucideIcon;
  test: (s: Stats) => boolean;
};

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: "first-task",
    title: "迈出第一步",
    desc: "完成第一个每日任务",
    icon: Footprints,
    test: (s) => s.tasksTotalDone >= 1,
  },
  {
    id: "first-checkin",
    title: "首次打卡",
    desc: "完成第一次每日打卡",
    icon: CalendarCheck,
    test: (s) => s.checkins >= 1,
  },
  {
    id: "streak-3",
    title: "三日连击",
    desc: "连续打卡 3 天",
    icon: Flame,
    test: (s) => s.bestStreak >= 3,
  },
  {
    id: "streak-7",
    title: "七日不辍",
    desc: "连续打卡 7 天",
    icon: Medal,
    test: (s) => s.bestStreak >= 7,
  },
  {
    id: "vocab-20",
    title: "词汇新芽",
    desc: "掌握 20 个单词（进入熟练复习阶段）",
    icon: Sprout,
    test: (s) => s.masteredWords >= 20,
  },
  {
    id: "vocab-50",
    title: "词汇繁茂",
    desc: "掌握 50 个单词",
    icon: TreeDeciduous,
    test: (s) => s.masteredWords >= 50,
  },
  {
    id: "read-3",
    title: "阅读入门",
    desc: "完成全部 3 篇阅读练习",
    icon: BookOpen,
    test: (s) => s.readings >= 3,
  },
  {
    id: "listen-3",
    title: "耳聪目明",
    desc: "完成全部 3 组听力听写",
    icon: Headphones,
    test: (s) => s.listenings >= 3,
  },
  {
    id: "talk-1",
    title: "对答如流",
    desc: "完成 1 个情景对话",
    icon: MessagesSquare,
    test: (s) => s.dialogues >= 1,
  },
  {
    id: "talk-5",
    title: "社交达人",
    desc: "完成全部 5 个情景对话",
    icon: Users,
    test: (s) => s.dialogues >= 5,
  },
  {
    id: "quest-1",
    title: "初试锋芒",
    desc: "通关第 1 个关卡",
    icon: Flag,
    test: (s) => s.questsCleared >= 1,
  },
  {
    id: "quest-all",
    title: "闯关王者",
    desc: "通关全部关卡",
    icon: Crown,
    test: (s) => s.questsCleared >= QUEST_LEVELS.length,
  },
  {
    id: "star-3",
    title: "完美三星",
    desc: "任意关卡获得 3 星评价",
    icon: Star,
    test: (s) => s.threeStar >= 1,
  },
  {
    id: "write-2",
    title: "下笔有神",
    desc: "完成 2 次写作练习",
    icon: PenLine,
    test: (s) => s.writing >= 2,
  },
  {
    id: "speak-3",
    title: "开口成章",
    desc: "完成 3 次口语练习",
    icon: Mic,
    test: (s) => s.speaking >= 3,
  },
  {
    id: "level-5",
    title: "表达新锐",
    desc: "等级达到 Lv.5",
    icon: Gem,
    test: (s) => s.level >= 5,
  },
];
