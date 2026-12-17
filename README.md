# LingoLeap 语跃

面向雅思 / 托福备考的每日英语练习站：词汇间隔重复、阅读理解、听力听写、口语与写作、情景对话、闯关挑战、每日打卡与成就系统。

- 在线访问（GitHub Pages）：https://ddanielyu540.github.io/lingoleap/
- 纯前端静态站点，无需后端；学习进度、草稿与设置保存在浏览器本地（localStorage），无需登录。

## 分支说明

| 分支 | 内容 | 用途 |
| --- | --- | --- |
| `main` | 构建后的静态成品（`index.html`、`assets/`、`favicon.svg`） | GitHub Pages 直接托管 |
| `source` | 完整可编辑源码（React + TypeScript + Vite + Tailwind CSS） | 下载、修改、重新构建 |

## 运行与构建

需要 Node.js `^22.13.0` 或 `>=24`。

```bash
npm install
npm run dev      # 本地开发：http://127.0.0.1:5173
npm run build    # 类型检查 + 构建，产物输出到 dist/
npm run preview  # 本地预览构建产物
```

`vite.config.ts` 中 `base: "./"` 表示使用相对路径，构建产物可部署到任意子路径（GitHub Pages 子目录即可直接使用）。

## 目录结构

```
src/pages/        7 个页面：TodayPage（今日学习/打卡）、VocabPage（词汇）、ReadListenPage（阅读与听力）、
                  SpeakWritePage（口语与写作）、DialoguePage（情景对话）、QuestPage（闯关）、MePage（成就/设置）
src/App.tsx       布局、侧边栏、顶栏与哈希路由分发
data/             全部学习内容（纯数据文件，改这里即可更新题目）
  vocab.ts        54 个学术词汇（音标、释义、例句、主题）
  reading.ts      3 篇阅读 × 5 道单选题（含解析）
  listening.ts    3 组听写 × 5 句（含译文）
  speaking.ts     7 道口语题（Part 1/2/3，含高分表达与示范回答）
  writing.ts      3 道写作题（Task 1/2，含写作思路、范文）
  dialogues.ts    5 个情景对话场景 × 5 轮选项（含点评）
  quests.ts       5 个关卡 × 6 题（含解析、解锁规则）
  achievements.ts 16 个成就徽章及判定条件
state/progress.tsx  进度状态管理：XP、等级、连胜、每日任务、打卡、成就、草稿
lib/                进度模型（progress.ts）、词汇间隔重复调度（vocabQueue.ts）、路由配置
hooks/              哈希路由（useHashRoute）、语音朗读（useSpeech，Web Speech API）
components/         通用组件（页头、进度环、朗读设置）与 shadcn/ui 基础组件
```

## 常见更新

- 加单词 / 改题目 / 换文章：编辑 `data/` 下对应文件。
- 改文案、样式、配色：页面在 `src/pages/`，设计令牌在 `src/globals.css`。
- 改完执行 `npm run build`，把 `dist/` 中的文件更新到 `main` 分支即可让线上生效；本地开发可用 `npm run dev` 边改边看。

## 说明

- 听力听写、情景对话、示范回答与单词发音使用浏览器 Web Speech API（`window.speechSynthesis`），Chrome / Edge 支持最好；语音与语速可在「我的成就 → 朗读设置」中调整。
- `dev/` 与 `functions/` 为 Qoder Sites 模板自带的本地函数开发脚手架，本项目未使用，可忽略。
