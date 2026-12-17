import {
  BookA,
  BookOpen,
  House,
  MessagesSquare,
  PenLine,
  Swords,
  Trophy,
  type LucideIcon,
} from "lucide-react";
import type { PageId } from "@/hooks/useHashRoute";

export const NAV_ITEMS: { page: PageId; href: string; label: string; icon: LucideIcon }[] = [
  { page: "today", href: "#/", label: "今日学习", icon: House },
  { page: "vocab", href: "#/vocab", label: "词汇积累", icon: BookA },
  { page: "read", href: "#/read", label: "阅读与听力", icon: BookOpen },
  { page: "write", href: "#/write", label: "口语与写作", icon: PenLine },
  { page: "talk", href: "#/talk", label: "情景对话", icon: MessagesSquare },
  { page: "quest", href: "#/quest", label: "闯关挑战", icon: Swords },
  { page: "me", href: "#/me", label: "我的成就", icon: Trophy },
];

export const PAGE_TITLES: Record<PageId, string> = {
  today: "今日学习",
  vocab: "词汇积累",
  read: "阅读与听力",
  write: "口语与写作",
  talk: "情景对话",
  quest: "闯关挑战",
  me: "我的成就",
};
