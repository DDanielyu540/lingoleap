export type WritingPrompt = {
  id: string;
  task: 1 | 2;
  title: string;
  prompt: string;
  minWords: number;
  minutes: number;
  table?: { caption: string; rows: string[][] };
  tips: string[];
  checklist: string[];
  phrases: { en: string; zh: string }[];
  modelEssay: string;
};

export const WRITING_PROMPTS: WritingPrompt[] = [
  {
    id: "w1-internet",
    task: 1,
    title: "互联网普及率的变化",
    prompt:
      "The table below shows the percentage of households with internet access in three countries in 2005 and 2020.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    minWords: 150,
    minutes: 20,
    table: {
      caption: "Households with internet access (%)",
      rows: [
        ["Country", "2005", "2020"],
        ["Japan", "57%", "93%"],
        ["Brazil", "14%", "71%"],
        ["Kenya", "4%", "29%"],
      ],
    },
    tips: [
      "第一段用自己的话改写题目，说明表格的内容。",
      "写出清晰的 Overview：三国普及率均大幅上升，日本始终领先、肯尼亚始终最低。",
      "分述时每组数据都与 2005 年对比，突出增幅差异（肯尼亚增长 7 倍以上，巴西增长 57 个百分点）。",
      "不要罗列所有数字，挑关键数据并做比较，时态统一用过去时。",
    ],
    checklist: [
      "第一段用自己的话改写了题目",
      "写了清晰的 Overview（不夹具体数据）",
      "使用了比较结构（compared with / whereas / by contrast）",
      "描述 2005 和 2020 时使用了过去时",
      "字数不少于 150 词",
    ],
    phrases: [
      {
        en: "Overall, the proportion of households with internet access rose substantially in all three countries.",
        zh: "总体而言，三个国家的互联网接入家庭比例都大幅上升。",
      },
      {
        en: "By 2020, Japan had the highest rate at 93%, while Kenya remained the lowest at 29%.",
        zh: "到 2020 年，日本以 93% 位居第一，而肯尼亚仍以 29% 垫底。",
      },
      {
        en: "Brazil saw the most dramatic growth, rising by 57 percentage points over the period.",
        zh: "巴西的增幅最为显著，在此期间上升了 57 个百分点。",
      },
    ],
    modelEssay:
      "The table compares the proportion of households with internet access in Japan, Brazil and Kenya in 2005 and 2020.\n\nOverall, internet access expanded significantly in all three countries over the fifteen-year period. Japan maintained the highest level of connectivity throughout, while Kenya remained the lowest.\n\nIn 2005, Japan already had the highest level of connectivity, with 57% of households online, and by 2020 this figure had risen to 93%. Brazil started from a much lower base of just 14%, but it experienced the most dramatic growth, climbing by 57 percentage points to 71% in 2020. Kenya recorded the lowest figures in both years; nevertheless, its rate increased more than sevenfold, from a mere 4% in 2005 to 29% in 2020.\n\nThus, although Brazil and Kenya narrowed the gap in relative terms, the absolute difference between the highest and lowest countries widened slightly, from 53 to 64 percentage points, underlining Japan's continued dominance.",
  },
  {
    id: "w2-free-uni",
    task: 2,
    title: "大学教育是否应该免费",
    prompt:
      "Some people believe that university education should be free for all students, while others think students should pay at least part of the cost.\n\nDiscuss both views and give your own opinion.",
    minWords: 250,
    minutes: 40,
    tips: [
      "开头：改写题目并亮明自己的立场（可以是折中观点）。",
      "主体段 1：支持免费的理由——教育公平、社会整体收益、减轻家庭负担。",
      "主体段 2：支持收费的理由——公共财政压力、毕业生个人收益更高。",
      "结尾：给出平衡观点，例如“低收入家庭免学费 + 其他学生低息贷款”。",
      "用连接词让论证清晰：On the one hand / On the other hand / In my view。",
    ],
    checklist: [
      "开头段明确表明了自己的观点",
      "两个观点各有独立段落，并配有例证",
      "使用了让步与转折结构（Admittedly / However）",
      "结尾段重申了个人立场",
      "字数不少于 250 词",
    ],
    phrases: [
      {
        en: "Those in favour of free university education argue that it promotes social equality.",
        zh: "支持免费大学教育的人认为，这能促进社会公平。",
      },
      {
        en: "Opponents contend that a university degree brings substantial personal benefits.",
        zh: "反对者声称，大学学位能带来可观的个人收益。",
      },
      {
        en: "In my view, a balanced approach would be far more practical.",
        zh: "在我看来，一种平衡的做法会务实得多。",
      },
    ],
    modelEssay:
      "In many countries, the cost of higher education has become a subject of heated debate. Some argue that university should be free for everyone, whereas others insist that students should contribute towards the expense. This essay will examine both perspectives before explaining why I favour a balanced approach.\n\nOn the one hand, making university free is seen as a matter of fairness. Young people from low-income families are often discouraged by tuition fees, which prevents talent from being developed and widens social inequality. Moreover, society as a whole benefits from an educated workforce: graduates contribute to innovation, public health and economic growth, so the cost is arguably a wise public investment rather than a burden.\n\nOn the other hand, opponents point out that free higher education places an enormous strain on public budgets. If governments had to fund every student, the quality of teaching and facilities could suffer. They also argue that graduates enjoy considerable personal advantages in the form of higher salaries and better career prospects, so it seems reasonable for them to share the cost. From this perspective, free university may even subsidise the children of wealthy families.\n\nIn my view, a balanced approach is the most practical. Basic tuition could be waived for students from low-income backgrounds, while other students could use income-contingent loans that are repaid only after they find well-paid employment. In this way, no one is excluded because of poverty, and taxpayers are not asked to shoulder an unlimited burden.\n\nIn conclusion, although free university education would promote equality, it is not financially realistic in every country. A system that combines public funding with fair student contributions offers the surest path to accessible and high-quality higher education.",
  },
  {
    id: "w2-tech",
    task: 2,
    title: "科技让生活更简单还是更复杂",
    prompt:
      "Some people think that technological progress makes our lives more complicated rather than simpler.\n\nTo what extent do you agree or disagree?",
    minWords: 250,
    minutes: 40,
    tips: [
      "立场可以是“部分同意”：科技确实简化了事务，但也制造了新的复杂性。",
      "主体段举例要具体：通信、支付、出行 vs 信息过载、隐私、设备依赖。",
      "每段一个中心论点 + 例证 + 回扣题目。",
      "结尾不要引入新观点，重申立场即可。",
    ],
    checklist: [
      "开头段清晰回应了 to what extent",
      "每个主体段有主题句和具体例证",
      "使用了一些高级表达（如 ironically / outweigh / dependency）",
      "检查了主谓一致和时态",
      "字数不少于 250 词",
    ],
    phrases: [
      {
        en: "Technological progress has undeniably simplified countless daily tasks.",
        zh: "不可否认，科技进步简化了无数日常事务。",
      },
      {
        en: "Ironically, the very tools designed to save time often create new pressures.",
        zh: "讽刺的是，那些为节省时间而设计的工具常常制造新的压力。",
      },
      {
        en: "On balance, I believe the benefits outweigh the drawbacks.",
        zh: "总的来说，我认为利大于弊。",
      },
    ],
    modelEssay:
      "From smartphones to online banking, technology now permeates almost every aspect of daily life. While many people celebrate the convenience it brings, others complain that modern life has become increasingly complicated. I partly agree with the latter view: technology simplifies individual tasks, but it also generates new layers of complexity that are difficult to escape.\n\nUndeniably, technology has removed countless practical obstacles. Paying bills, booking tickets and holding meetings no longer require queues or paperwork; a few taps on a screen are enough. For people with limited mobility, remote services and smart home devices can make daily life dramatically easier. In these respects, the claim that technology simplifies life is entirely justified.\n\nHowever, simplicity in one area often creates complexity in another. The constant flow of messages and notifications makes it harder than ever to concentrate, and workers are increasingly expected to be available at all hours. In addition, managing dozens of accounts, passwords and applications — each with its own rules — can feel like a second job, particularly for older generations. Ironically, the very tools designed to save time often create new pressures.\n\nIn my view, the key issue is not technology itself but how we use it. Those who set clear boundaries tend to benefit from its conveniences, whereas those who feel obliged to keep up with every new device may indeed experience life as more complicated. Schools and employers could do more to help people develop digital habits that simplify rather than overwhelm.\n\nIn conclusion, although technological progress has undoubtedly made many tasks simpler, it has also introduced new forms of complexity. On balance, I believe the benefits outweigh the drawbacks, provided that individuals and institutions learn to use technology selectively.",
  },
];

export function getWritingPrompt(id: string): WritingPrompt | undefined {
  return WRITING_PROMPTS.find((w) => w.id === id);
}
