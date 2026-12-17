export type SpeakingPrompt = {
  id: string;
  part: "Part 1" | "Part 2" | "Part 3";
  topic: string;
  question: string;
  points?: string[];
  prepSec: number;
  speakSec: number;
  modelAnswer: string;
  phrases: { en: string; zh: string }[];
  tip: string;
};

export const SPEAKING_PROMPTS: SpeakingPrompt[] = [
  {
    id: "p1-hometown",
    part: "Part 1",
    topic: "Hometown · 家乡",
    question: "Where is your hometown, and what do you like most about it?",
    prepSec: 15,
    speakSec: 45,
    modelAnswer:
      "My hometown is a medium-sized city in the south of China, best known for its relaxed pace of life and its delicious street food. What I like most about it is the sense of community — neighbours still greet each other by name, and my grandparents have known their neighbours for decades. Although I now live in a much larger city, I go back whenever I get the chance.",
    phrases: [
      { en: "It is best known for its relaxed pace of life.", zh: "它以悠闲的生活节奏而闻名。" },
      { en: "What I like most about it is the sense of community.", zh: "我最喜欢它的一点是那种社区归属感。" },
      { en: "I go back whenever I get the chance.", zh: "我一有机会就回去。" },
    ],
    tip: "Part 1 回答控制在 2–4 句：先直接回答，再补充一个细节或例子，避免只回答一个词。",
  },
  {
    id: "p1-study",
    part: "Part 1",
    topic: "Study / Work · 学习与工作",
    question: "Do you work or are you a student? What do you enjoy most about it?",
    prepSec: 15,
    speakSec: 45,
    modelAnswer:
      "I'm a university student majoring in engineering, and what I enjoy most about my studies is the freedom to explore subjects beyond my own field. For instance, I recently took an elective on public speaking, which turned out to be far more useful than I had expected. Working in small groups is another highlight, because discussing ideas with classmates often helps me see a problem from a new angle.",
    phrases: [
      { en: "I'm majoring in engineering.", zh: "我主修工程学。" },
      { en: "It turned out to be far more useful than I had expected.", zh: "结果它比我预想的要有用得多。" },
      { en: "It helps me see a problem from a new angle.", zh: "它帮助我从新的角度看待问题。" },
    ],
    tip: "即使真实情况很普通，也可以像范文一样用 for instance 补充一个具体的选修课或小组经历，让回答更饱满。",
  },
  {
    id: "p1-freetime",
    part: "Part 1",
    topic: "Free Time · 业余时间",
    question: "What do you usually do in your free time?",
    prepSec: 15,
    speakSec: 45,
    modelAnswer:
      "In my free time, I'm drawn to anything that gets me away from a screen. I usually go for a run in the park or cook a proper meal for my friends. Cooking is something I've only picked up recently, but I find it surprisingly relaxing — and it's a great excuse to catch up with people. On quieter evenings, I'll curl up with a novel or a podcast.",
    phrases: [
      { en: "I'm drawn to anything that gets me away from a screen.", zh: "我喜欢任何能让我离开屏幕的事。" },
      { en: "Cooking is something I've only picked up recently.", zh: "做饭是我最近才学会的。" },
      { en: "It's a great excuse to catch up with people.", zh: "这是和朋友叙旧的好理由。" },
    ],
    tip: "描述爱好时加一点“为什么”和“最近的变化”（如 only picked up recently），会显得真实自然。",
  },
  {
    id: "p2-book",
    part: "Part 2",
    topic: "A Book · 一本书",
    question: "Describe a book you have read that changed the way you think.",
    points: [
      "what the book was",
      "when and why you read it",
      "what it was about",
      "and explain how it changed the way you think",
    ],
    prepSec: 60,
    speakSec: 120,
    modelAnswer:
      "I'd like to talk about a book called Thinking, Fast and Slow by Daniel Kahneman, which I read during my second year of university after a friend recommended it. The book is about how our minds make decisions, and it explains that we rely on two systems of thinking — one fast and intuitive, the other slow and deliberate. What struck me most was how easily our fast thinking leads us to biases and wrong judgements. It completely changed my perspective on my own opinions: now, before I'm sure about something, I ask myself whether I've actually thought it through or simply followed my first impression. Since then, I've become more patient with people who disagree with me, because I realise they may just be relying on a different system of thinking.",
    phrases: [
      { en: "I'd like to talk about a book called ...", zh: "我想谈谈一本叫…的书。" },
      { en: "What struck me most was ...", zh: "最打动我的是…" },
      { en: "It completely changed my perspective on ...", zh: "它彻底改变了我对…的看法。" },
      { en: "think it through", zh: "把问题想透彻" },
    ],
    tip: "Part 2 按题卡四个要点逐一说：是什么 → 何时为何读 → 内容 → 影响。用 What struck me most 引出感受，时长控制在 1 分半到 2 分钟。",
  },
  {
    id: "p2-skill",
    part: "Part 2",
    topic: "A New Skill · 新技能",
    question: "Describe a skill you would like to learn in the future.",
    points: [
      "what the skill is",
      "how you would learn it",
      "what difficulties you might face",
      "and explain why this skill is important to you",
    ],
    prepSec: 60,
    speakSec: 120,
    modelAnswer:
      "A skill I'd really love to learn in the future is sign language. I've been thinking about it since I saw a volunteer helping a deaf couple in a café — the way she bridged the gap between them and the staff made a deep impression on me. If I decided to learn it, I would start with online video lessons and then join a local practice group to communicate with real users of sign language. The biggest challenge would probably be consistency, because sign language relies heavily on muscle memory, so it needs daily practice. Another difficulty is that it varies from region to region. Still, I think it's worth the effort: it would allow me to communicate with a community that is often overlooked and make everyday situations easier for others.",
    phrases: [
      { en: "It made a deep impression on me.", zh: "它给我留下了深刻的印象。" },
      { en: "bridge the gap between ...", zh: "在…之间架起桥梁" },
      { en: "It relies heavily on muscle memory.", zh: "它高度依赖肌肉记忆。" },
      { en: "It's worth the effort.", zh: "它值得付出努力。" },
    ],
    tip: "遇到假设类题卡（would like to），用 I would / It would 的虚拟语气，让考官听到你对语法结构的掌控。",
  },
  {
    id: "p3-language",
    part: "Part 3",
    topic: "Language Learning · 语言学习",
    question: "Why do you think some people find it easier to learn a foreign language than others?",
    prepSec: 20,
    speakSec: 60,
    modelAnswer:
      "I think several factors are at play. For one thing, personality matters a great deal — people who are not afraid of making mistakes tend to improve faster, because they get far more speaking practice. Motivation is equally crucial: someone who genuinely needs the language for work or study will naturally spend more time on it. There's also a practical factor, namely exposure. If you grow up hearing two languages, your brain becomes more flexible at distinguishing sounds. That said, I'm convinced that the biggest difference comes down to consistent practice rather than talent.",
    phrases: [
      { en: "Several factors are at play.", zh: "有几个因素在起作用。" },
      { en: "For one thing, personality matters a great deal.", zh: "一方面，性格影响很大。" },
      { en: "That said, ...", zh: "话虽如此…" },
      { en: "It comes down to consistent practice.", zh: "这归结于持续的练习。" },
    ],
    tip: "Part 3 用“观点 + 原因 + 让步”的结构：先列出 2–3 个因素，再用 That said 转折收束，展示思辨能力。",
  },
  {
    id: "p3-tech",
    part: "Part 3",
    topic: "Technology & Education · 科技与教育",
    question: "How has technology changed the way people learn languages?",
    prepSec: 20,
    speakSec: 60,
    modelAnswer:
      "Technology has transformed language learning in several ways. In the past, learners depended almost entirely on teachers and textbooks, whereas today apps and online courses make it possible to practise anywhere, at any pace. Artificial intelligence has gone a step further — it can correct pronunciation instantly and simulate conversations with native speakers. As a result, learners are far less dependent on classrooms. On the other hand, I'd argue that technology is a tool rather than a substitute: without self-discipline, endless resources and notifications can easily become distractions. So the real change is not just access to materials, but the way learners manage their own progress.",
    phrases: [
      { en: "Technology has gone a step further.", zh: "科技更进一步。" },
      { en: "It is a tool rather than a substitute.", zh: "它是工具，而不是替代品。" },
      { en: "Without self-discipline, ...", zh: "如果没有自律，…" },
    ],
    tip: "辩证回答：先讲 technology 带来的便利，再用 On the other hand 指出局限，结尾给出自己的判断。",
  },
];

export function getSpeakingPrompt(id: string): SpeakingPrompt | undefined {
  return SPEAKING_PROMPTS.find((p) => p.id === id);
}
