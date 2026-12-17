export type ReadingQuestion = {
  q: string;
  options: string[];
  answer: number;
  explain: string;
};

export type ReadingPassage = {
  id: string;
  title: string;
  titleZh: string;
  topic: string;
  difficulty: 1 | 2 | 3;
  minutes: number;
  paragraphs: string[];
  questions: ReadingQuestion[];
};

export const READINGS: ReadingPassage[] = [
  {
    id: "convenience",
    title: "The Hidden Cost of Convenience",
    titleZh: "便利背后的隐形代价",
    topic: "环境 · 消费",
    difficulty: 1,
    minutes: 4,
    paragraphs: [
      "Every year, billions of single-use items — coffee cups, plastic bags, takeaway containers — are thrown away within minutes of being bought. They are cheap, convenient and designed to be forgotten. Yet the true cost of this convenience is anything but small.",
      "Producing these items requires water, energy and raw materials. A single paper cup, for example, consumes roughly a quarter of a litre of water and a thin layer of oil-based plastic to coat its inside, making it difficult to recycle. Multiply that by billions, and the environmental burden becomes considerable. Most of these products are used once and then buried in landfills or burned, releasing carbon dioxide and toxic chemicals into the air.",
      "Some governments have responded by banning plastic bags or taxing disposable packaging. Critics argue that such measures simply shift the problem elsewhere, pushing consumers towards other disposable products. Supporters counter that taxes and bans send a powerful signal: convenience should not come at the expense of the environment. Ultimately, what matters most may be a change in mindset — from 'use and discard' to 'reuse and repair'.",
    ],
    questions: [
      {
        q: "What is the main idea of the passage?",
        options: [
          "Single-use products are too expensive for most consumers.",
          "The convenience of disposable items carries significant hidden environmental costs.",
          "Paper cups are more harmful than plastic bags.",
          "Governments have successfully solved the plastic problem.",
        ],
        answer: 1,
        explain: "全文围绕一次性用品的“隐形代价”展开：生产消耗资源、丢弃后污染环境，并讨论了政策与观念转变。B 最全面地概括了主旨。",
      },
      {
        q: "The phrase \"anything but small\" in Paragraph 1 is closest in meaning to:",
        options: ["not small at all", "slightly smaller", "difficult to measure", "unimportant"],
        answer: 0,
        explain: "anything but 意为“绝不，一点也不”，anything but small 即“一点也不小”。这是一种强调代价巨大的修辞表达。",
      },
      {
        q: "According to Paragraph 2, why does a paper cup have an environmental cost?",
        options: [
          "It is made entirely from recycled materials.",
          "It takes hundreds of years to break down.",
          "Producing it uses water and a plastic lining makes it hard to recycle.",
          "It is more popular than plastic cups.",
        ],
        answer: 2,
        explain: "第二段指出纸杯生产消耗约四分之一升水，内层涂有油基塑料薄膜导致难以回收，C 与原文对应。",
      },
      {
        q: "What do critics of taxes and bans believe?",
        options: [
          "They send a strong signal to consumers.",
          "They are the cheapest way to reduce waste.",
          "They may simply push the problem towards other disposable products.",
          "They make convenience more affordable.",
        ],
        answer: 2,
        explain: "原文说 critics argue that such measures simply shift the problem elsewhere, pushing consumers towards other disposable products，C 是对该句的同义转述。A 是支持者的观点。",
      },
      {
        q: "Which of the following best describes the author's attitude?",
        options: [
          "Completely indifferent to environmental problems.",
          "Opposed to any form of government action.",
          "Concerned, but hopeful about a change in people's mindsets.",
          "Confident that technology alone will solve the problem.",
        ],
        answer: 2,
        explain: "作者既指出问题的严重性，又以“what matters most may be a change in mindset”收尾，态度是“担忧但寄望于观念转变”，C 最贴切。",
      },
    ],
  },
  {
    id: "sleep",
    title: "How Sleep Shapes Memory",
    titleZh: "睡眠如何塑造记忆",
    topic: "健康 · 科学",
    difficulty: 2,
    minutes: 5,
    paragraphs: [
      "For centuries, sleep was regarded as a passive state in which the brain simply switched off. Modern neuroscience has overturned this view. Far from resting, the sleeping brain is remarkably active, replaying the events of the day and deciding what is worth keeping.",
      "During deep sleep, the hippocampus — a small structure deep in the brain — transfers newly formed memories to the neocortex for long-term storage. This process, known as memory consolidation, is why a good night's sleep after studying can make the difference between forgetting and remembering. In one well-known experiment, participants who slept after learning a list of words recalled significantly more of them the next day than those who stayed awake for the same period.",
      "Sleep also appears to support creativity. Researchers found that people were more likely to solve a complex puzzle after sleeping on it, as if the brain had reorganised the information overnight. In contrast, sleep deprivation harms attention, decision-making and emotional control. Students who stay up all night before an exam may therefore be undermining their own efforts — trading a few extra hours of revision for a brain that cannot perform at its best.",
    ],
    questions: [
      {
        q: "What was the traditional view of sleep mentioned in the passage?",
        options: [
          "It is an active process of memory consolidation.",
          "It is a passive state in which the brain simply switches off.",
          "It is important only for young children.",
          "It is less important than diet.",
        ],
        answer: 1,
        explain: "第一段明确提到 sleep was regarded as a passive state in which the brain simply switched off，现代神经科学推翻了这一旧观点。",
      },
      {
        q: "What happens to memories during deep sleep?",
        options: [
          "They are completely erased.",
          "They move from the hippocampus to the neocortex.",
          "They are stored in the brainstem.",
          "They are replaced by new information.",
        ],
        answer: 1,
        explain: "第二段指出海马体在深度睡眠中把新形成的记忆转移到新皮层（neocortex）进行长期储存，即记忆巩固。",
      },
      {
        q: "Why does the author mention the word-list experiment?",
        options: [
          "To show that staying awake improves memory.",
          "To illustrate how sleep aids memory consolidation.",
          "To prove that students should study at night.",
          "To compare two different kinds of sleep.",
        ],
        answer: 1,
        explain: "实验发现睡过觉的参与者次日回忆出的单词明显更多，作者借此具体说明睡眠有助于记忆巩固。",
      },
      {
        q: "What does the word \"undermining\" in the last paragraph most likely mean?",
        options: ["strengthening", "weakening", "improving", "ignoring"],
        answer: 1,
        explain: "undermine 意为“削弱、损害”。通宵复习换来一个无法全力运转的大脑，等于削弱了自己的努力。",
      },
      {
        q: "What is the author's main purpose in writing this passage?",
        options: [
          "To argue that people should sleep less before exams.",
          "To explain how sleep contributes to memory and thinking.",
          "To describe the structure of the human brain.",
          "To complain about exam pressure on students.",
        ],
        answer: 1,
        explain: "全文从记忆巩固、创造力到睡眠不足的负面影响，说明睡眠对记忆与思维的重要作用，B 概括准确。",
      },
    ],
  },
  {
    id: "urban-farming",
    title: "The Return of Urban Farming",
    titleZh: "城市农业的回归",
    topic: "城市 · 农业",
    difficulty: 3,
    minutes: 6,
    paragraphs: [
      "A century ago, most food consumed in cities arrived from nearby farmland. Today, it typically travels hundreds or even thousands of kilometres, often crossing continents. This long journey keeps supermarket shelves full year-round, but it also generates a substantial share of greenhouse gas emissions and leaves cities exposed to disruptions in distant supply chains.",
      "In response, a growing number of city dwellers have begun to experiment with urban agriculture. Rooftop gardens in Tokyo, vertical farms in Singapore and community plots in Detroit all aim to shorten the distance between producer and consumer. Advocates point to benefits that go far beyond food itself: fresher produce, reduced transport emissions, cooler buildings in summer and stronger neighbourhood ties.",
      "Yet the movement faces considerable obstacles. Land in cities is expensive, and many sites suffer from soil contamination, making them unsuitable for growing crops. Vertical farms, meanwhile, consume large amounts of electricity for lighting, which can offset the savings in transport emissions. Critics therefore argue that urban farming is a noble experiment that can only ever meet a tiny fraction of a city's needs.",
      "Supporters disagree. They contend that the value of urban farming should not be measured in tonnes alone. By reconnecting people with how food is produced, these projects cultivate public awareness and demand for sustainable agriculture. Even if cities never become self-sufficient, the argument goes, a modest transformation in how residents think about food may prove its most valuable harvest.",
    ],
    questions: [
      {
        q: "What does the author suggest about the distance food travels today?",
        options: [
          "It has decreased steadily over the last century.",
          "It contributes to emissions and makes supply chains fragile.",
          "It only affects tropical countries.",
          "It makes supermarket food less fresh in every season.",
        ],
        answer: 1,
        explain: "第一段指出长途运输产生大量温室气体排放，并使城市容易受到远方供应链中断的影响，B 正确。“全年货架充足”被提及，但未说食物不新鲜。",
      },
      {
        q: "Which of the following is NOT mentioned as a benefit of urban agriculture?",
        options: ["Fresher produce", "Cooler buildings in summer", "Stronger community ties", "Lower food prices"],
        answer: 3,
        explain: "第二段列举的好处包括 fresher produce、reduced transport emissions、cooler buildings in summer 和 stronger neighbourhood ties，并未提到降低食品价格。",
      },
      {
        q: "What obstacle to urban farming is mentioned in Paragraph 3?",
        options: [
          "A shortage of interested consumers.",
          "Soil contamination at many urban sites.",
          "Government bans on rooftop gardens.",
          "High lighting costs for rooftop gardens.",
        ],
        answer: 1,
        explain: "第三段提到城市土地昂贵、许多地块存在土壤污染（soil contamination）而不适合种植。耗电问题针对的是 vertical farms（垂直农场），而非屋顶花园。",
      },
      {
        q: "The word \"offset\" in Paragraph 3 is closest in meaning to:",
        options: ["increase", "cancel out", "explain", "ignore"],
        answer: 1,
        explain: "offset 意为“抵消、弥补”。垂直农场照明耗电量大，可能抵消运输减排带来的节省。",
      },
      {
        q: "Which statement would supporters of urban farming most likely agree with?",
        options: [
          "Urban farming must eventually feed entire cities to be worthwhile.",
          "Part of its real value lies in changing how people think about food.",
          "Vertical farms are always superior to rooftop gardens.",
          "Transport emissions are not an important problem.",
        ],
        answer: 1,
        explain: "最后一段支持者认为不应只用产量衡量其价值，城市农业能培养公众意识、改变居民对食物的看法，B 与原文一致。",
      },
    ],
  },
];

export function getReading(id: string): ReadingPassage | undefined {
  return READINGS.find((r) => r.id === id);
}
