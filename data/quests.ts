export type QuestQuestion = {
  id: string;
  passage?: string;
  prompt: string;
  options: string[];
  answer: number;
  explain: string;
};

export type QuestLevel = {
  id: string;
  title: string;
  titleZh: string;
  topic: string;
  desc: string;
  questions: QuestQuestion[];
};

export const QUEST_LEVELS: QuestLevel[] = [
  {
    id: "l1",
    title: "Word Foundations",
    titleZh: "词汇基石",
    topic: "语境词义",
    desc: "在句子中选出最恰当的学术词汇，为后面的关卡打好地基。",
    questions: [
      {
        id: "l1q1",
        prompt: "The new policy will ___ economic growth in rural areas.",
        options: ["boost", "consume", "decline", "constrain"],
        answer: 0,
        explain: "boost 意为“促进、推动”，与 economic growth 搭配自然。consume 消耗，constrain 限制，decline 下降，均不合句意。",
      },
      {
        id: "l1q2",
        prompt: "Clean water is ___ to public health.",
        options: ["considerable", "essential", "controversial", "reluctant"],
        answer: 1,
        explain: "be essential to 意为“对…必不可少”。considerable 相当大的；controversial 有争议的；reluctant 不情愿的。",
      },
      {
        id: "l1q3",
        prompt: "Researchers ___ the decline in crime to better street lighting.",
        options: ["compensate", "exaggerate", "attribute", "eliminate"],
        answer: 2,
        explain: "attribute A to B 意为“把 A 归因于 B”，是学术写作高频搭配。",
      },
      {
        id: "l1q4",
        prompt: "Planting trees can help ___ the effects of climate change.",
        options: ["dominate", "fluctuate", "perceive", "mitigate"],
        answer: 3,
        explain: "mitigate 意为“缓解、减轻”。植树的常见益处正是缓解气候变化的影响。",
      },
      {
        id: "l1q5",
        prompt: "Many consumers are ___ to pay extra for eco-friendly products.",
        options: ["reluctant", "abundant", "apparent", "diverse"],
        answer: 0,
        explain: "be reluctant to do sth 意为“不情愿做某事”。abundant 丰富的；apparent 显而易见的；diverse 多样的。",
      },
      {
        id: "l1q6",
        prompt: "The museum displays both classical and ___ art.",
        options: ["inevitable", "contemporary", "comprehensive", "prevalent"],
        answer: 1,
        explain: "contemporary art 意为“当代艺术”，与 classical（古典的）形成对照。",
      },
    ],
  },
  {
    id: "l2",
    title: "Grammar Workshop",
    titleZh: "语法工坊",
    topic: "核心语法",
    desc: "时态、从句、虚拟语气、主谓一致——雅思写作语法分的来源。",
    questions: [
      {
        id: "l2q1",
        prompt: "By the time the train arrived, we ___ for over an hour.",
        options: ["have waited", "were waiting", "had been waiting", "wait"],
        answer: 2,
        explain: "“过去的过去 + 持续一段时间”用过去完成进行时 had been waiting，强调在火车到达前已经持续等了一个多小时。",
      },
      {
        id: "l2q2",
        prompt: "The report, ___ was published last week, has attracted widespread attention.",
        options: ["that", "which", "what", "it"],
        answer: 1,
        explain: "逗号隔开的非限定性定语从句指物时用 which，不能用 that。",
      },
      {
        id: "l2q3",
        prompt: "If the government ___ more in public transport, traffic congestion would be less severe.",
        options: ["invested", "invests", "had invested", "will invest"],
        answer: 0,
        explain: "第二条件句（与现在事实相反）：If + 一般过去时，主句用 would + 动词原形。",
      },
      {
        id: "l2q4",
        prompt: "Neither the students nor the teacher ___ satisfied with the new schedule.",
        options: ["were", "are", "have been", "was"],
        answer: 3,
        explain: "neither ... nor ... 连接主语时谓语遵循“就近原则”，与最近的 the teacher 保持一致，用单数 was。",
      },
      {
        id: "l2q5",
        prompt: "The new bridge ___ by the end of next year.",
        options: ["will complete", "will have been completed", "has completed", "was completed"],
        answer: 1,
        explain: "by the end of next year 是将来完成时的标志；桥是“被建完”，用将来完成时的被动语态 will have been completed。",
      },
      {
        id: "l2q6",
        prompt: "It is essential that every applicant ___ the form in person.",
        options: ["submits", "submitting", "submit", "submitted"],
        answer: 2,
        explain: "It is essential that ... 引导的从句用虚拟语气 (should) + 动词原形，should 省略后用 submit。",
      },
    ],
  },
  {
    id: "l3",
    title: "Reading Sprint",
    titleZh: "阅读速览",
    topic: "快速阅读",
    desc: "短篇速读：抓主旨、做推断、辨态度，模拟雅思阅读的思维节奏。",
    questions: [
      {
        id: "l3q1",
        passage:
          "Unlike honeybees, which live in large colonies with a single queen, many solitary bee species nest alone in hollow plant stems or tiny tunnels in the soil.",
        prompt: "What is the main difference the passage describes?",
        options: [
          "Solitary bees nest alone, while honeybees live in colonies.",
          "Honeybees are much larger than solitary bees.",
          "Solitary bees do not need any food.",
          "Honeybees nest in tiny tunnels in the soil.",
        ],
        answer: 0,
        explain: "原文用 Unlike 对比：蜜蜂（honeybees）群居且有蜂王，而许多独居蜂（solitary bees）独自筑巢。",
      },
      {
        id: "l3q2",
        passage:
          "The invention of the shipping container in the 1950s dramatically reduced the cost of loading and unloading goods. Before containers, dockworkers moved cargo piece by piece, a process that could take days.",
        prompt: "What can be inferred about loading goods before containers?",
        options: [
          "It was done entirely by machines.",
          "It took days and was expensive.",
          "It only happened at night.",
          "It was cheaper than today.",
        ],
        answer: 1,
        explain: "集装箱大大降低了装卸成本，且此前要靠工人逐件搬运、耗时数天，可推知此前装卸既慢又贵。",
      },
      {
        id: "l3q3",
        passage:
          "Although modern zoos present themselves as centres of conservation, critics argue that keeping large animals in small enclosures causes stress and abnormal behaviour.",
        prompt: "What do critics believe?",
        options: [
          "Modern zoos do nothing for conservation.",
          "Zoos should be closed to children.",
          "Large animals suffer in small enclosures.",
          "Small animals enjoy living in zoos.",
        ],
        answer: 2,
        explain: "critics argue 后是观点核心：把大型动物关在小围栏里会造成压力与异常行为。",
      },
      {
        id: "l3q4",
        passage:
          "The Mediterranean diet, rich in olive oil, vegetables and fish, has long been linked to a lower risk of heart disease. However, researchers caution that the evidence mostly comes from observational studies, which cannot prove cause and effect.",
        prompt: "Why do researchers remain cautious?",
        options: [
          "Olive oil is becoming too expensive.",
          "Observational studies cannot prove causation.",
          "Heart disease is impossible to treat.",
          "The diet is too hard to follow.",
        ],
        answer: 1,
        explain: "原文明确指出观察性研究 cannot prove cause and effect（不能证明因果关系），因此研究者保持谨慎。",
      },
      {
        id: "l3q5",
        passage:
          "Remote work was once seen as a temporary arrangement, but widespread adoption during the pandemic turned it into a permanent option for many companies.",
        prompt: "What happened to remote work according to the passage?",
        options: [
          "It was abandoned after the pandemic.",
          "It remained a temporary arrangement.",
          "It only suited small companies.",
          "It became a lasting option for many companies.",
        ],
        answer: 3,
        explain: "turned it into a permanent option 对应“成为许多公司的长期选项”。",
      },
      {
        id: "l3q6",
        passage:
          "Many cities are planting trees not only for their beauty but also because tree canopies can lower street temperatures by several degrees on hot summer days.",
        prompt: "According to the passage, what is one practical benefit of urban trees?",
        options: [
          "They can cool down streets in summer.",
          "They attract large numbers of tourists.",
          "They replace air conditioners completely.",
          "They grow very quickly in cities.",
        ],
        answer: 0,
        explain: "树冠（tree canopies）能在炎热夏日把街道温度降低几度——这是原文给出的实际好处。",
      },
    ],
  },
  {
    id: "l4",
    title: "Academic Lexicon",
    titleZh: "学术词库",
    topic: "构词与搭配",
    desc: "词形变化、固定搭配与学术语境用词，冲击词汇高分。",
    questions: [
      {
        id: "l4q1",
        prompt: "The government has ___ more funds to rural schools this year.",
        options: ["emerged", "allocated", "fluctuated", "deteriorated"],
        answer: 1,
        explain: "allocate funds to ... 意为“向…拨出资金”，是学术与新闻高频搭配。",
      },
      {
        id: "l4q2",
        prompt: "Solar panels are becoming cheaper than ___ energy sources.",
        options: ["conventional", "vulnerable", "ambiguous", "reluctant"],
        answer: 0,
        explain: "conventional energy sources 意为“传统能源”，与太阳能形成对比。",
      },
      {
        id: "l4q3",
        prompt: "Plants in the desert have developed remarkable ___ to harsh conditions.",
        options: ["advocates", "allocations", "adaptations", "alternatives"],
        answer: 2,
        explain: "adapt（v. 适应）的名词是 adaptation（适应；适应能力）。注意不要与 advocate（提倡者）混淆。",
      },
      {
        id: "l4q4",
        prompt: "After the scandal, the company took steps to ___ public trust.",
        options: ["restore", "undermine", "eliminate", "exaggerate"],
        answer: 0,
        explain: "restore public trust 意为“恢复公众信任”。undermine（削弱）与句意正好相反。",
      },
      {
        id: "l4q5",
        prompt: "A ___ approach is needed — the problem is too complex to be solved piecemeal.",
        options: ["reluctant", "ambiguous", "comprehensive", "vulnerable"],
        answer: 2,
        explain: "comprehensive approach 意为“全面的方法”，与后半句“不能零敲碎打”相呼应。",
      },
      {
        id: "l4q6",
        prompt: "The writer's main argument is ___ by a lack of reliable statistics.",
        options: ["cultivated", "undermined", "anticipated", "facilitated"],
        answer: 1,
        explain: "undermine 意为“削弱”。缺乏可靠数据削弱了作者的主要论点。",
      },
    ],
  },
  {
    id: "l5",
    title: "Final Challenge",
    titleZh: "综合挑战",
    topic: "综合运用",
    desc: "倒装、虚拟、同义替换与阅读推理——用一套题检验你的综合实力。",
    questions: [
      {
        id: "l5q1",
        prompt: "The city's population rose ___ over the decade, with only minor year-to-year changes.",
        options: ["reluctantly", "ambiguously", "steadily", "inevitably"],
        answer: 2,
        explain: "下半年变化很小 (only minor year-to-year changes) 说明人口“稳步地”上升，用 steadily。",
      },
      {
        id: "l5q2",
        prompt: "___ the heavy rain, the outdoor ceremony was cancelled.",
        options: ["Despite", "Although", "In spite", "Due to"],
        answer: 3,
        explain: "Due to 后接名词短语，意为“由于”。Despite / In spite of 表让步，与“取消”的因果关系矛盾；Although 后接从句。",
      },
      {
        id: "l5q3",
        prompt: "Not only ___ the exam, but she also received the highest score in her class.",
        options: ["she passed", "did she pass", "passed she", "she did pass"],
        answer: 1,
        explain: "Not only 位于句首时主句用部分倒装：did she pass。",
      },
      {
        id: "l5q4",
        prompt: "Which sentence best paraphrases \"The government should invest more in public transport\"?",
        options: [
          "The government has spent too much on public transport.",
          "Public transport should avoid government investment.",
          "More public money ought to be spent on transport services.",
          "Investing in roads is more important than investing in buses.",
        ],
        answer: 2,
        explain: "同义替换：invest more → more money ought to be spent；public transport → transport services。这是雅思阅读最核心的考点。",
      },
      {
        id: "l5q5",
        prompt: "The number of students choosing online courses ___ increased dramatically since 2020.",
        options: ["have", "has", "were", "was"],
        answer: 1,
        explain: "the number of ... 作主语时谓语用单数；since 2020 是现在完成时的标志，故用 has increased。",
      },
      {
        id: "l5q6",
        passage:
          "A survey found that employees who took short breaks every hour reported fewer errors than those who worked continuously. Yet managers often interpret any break as a lack of commitment.",
        prompt: "What do managers often assume about breaks?",
        options: [
          "That taking breaks shows a lack of commitment.",
          "That breaks improve accuracy at work.",
          "That employees should rest for longer.",
          "That surveys about breaks are unreliable.",
        ],
        answer: 0,
        explain: "interpret any break as a lack of commitment 意为“把任何休息都解读为缺乏投入”，A 与之同义。",
      },
    ],
  },
];

export function getQuestLevel(id: string): QuestLevel | undefined {
  return QUEST_LEVELS.find((l) => l.id === id);
}

export function isQuestUnlocked(levelIndex: number, cleared: Record<string, unknown>): boolean {
  if (levelIndex === 0) return true;
  return !!cleared[QUEST_LEVELS[levelIndex - 1].id];
}
