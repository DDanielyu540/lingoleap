export type ListeningSet = {
  id: string;
  title: string;
  titleZh: string;
  scene: string;
  difficulty: 1 | 2 | 3;
  sentences: { en: string; zh: string }[];
};

export const LISTENINGS: ListeningSet[] = [
  {
    id: "campus",
    title: "Campus Life",
    titleZh: "校园生活",
    scene: "讲座通知、作业截止、问路——最贴近校园日常的句子。",
    difficulty: 1,
    sentences: [
      {
        en: "The library will close at nine o'clock during the exam week.",
        zh: "考试周期间图书馆将在九点闭馆。",
      },
      {
        en: "I have to hand in my assignment before Friday afternoon.",
        zh: "我必须在周五下午之前交作业。",
      },
      {
        en: "Could you tell me where the student centre is?",
        zh: "你能告诉我学生中心在哪里吗？",
      },
      {
        en: "She missed the morning lecture because she overslept.",
        zh: "她因为睡过头错过了早上的讲座。",
      },
      {
        en: "There are still a few seats left for the evening seminar.",
        zh: "晚上的研讨会还剩几个座位。",
      },
    ],
  },
  {
    id: "travel",
    title: "Travelling & Transport",
    titleZh: "旅行出行",
    scene: "值机、航班延误、站台广播——雅思听力 Section 1 高频场景。",
    difficulty: 2,
    sentences: [
      {
        en: "Would you prefer a window seat or an aisle seat?",
        zh: "你想要靠窗的座位还是靠过道的座位？",
      },
      {
        en: "The flight has been delayed by about forty minutes due to bad weather.",
        zh: "由于天气恶劣，航班延误了大约四十分钟。",
      },
      {
        en: "Passengers are advised to check in at least two hours before departure.",
        zh: "建议乘客至少提前两小时办理登机手续。",
      },
      {
        en: "The train to the airport leaves every fifteen minutes from platform three.",
        zh: "开往机场的列车每十五分钟从三号站台发车。",
      },
      {
        en: "Please make sure that your hand luggage fits into the overhead compartment.",
        zh: "请确保您的手提行李能放入头顶行李舱。",
      },
    ],
  },
  {
    id: "lecture",
    title: "Academic Lecture",
    titleZh: "学术讲座",
    scene: "城市化、书写起源、相关性研究——托福学术听力的典型句式。",
    difficulty: 3,
    sentences: [
      {
        en: "Today we will examine how urbanisation has transformed the landscape of coastal cities.",
        zh: "今天我们将探讨城市化如何改变了沿海城市的面貌。",
      },
      {
        en: "Contrary to popular belief, the earliest examples of writing were used for accounting purposes.",
        zh: "与普遍看法相反，最早的书写文字是用于记账的。",
      },
      {
        en: "The data suggest a strong correlation between air quality and life expectancy.",
        zh: "数据显示，空气质量与预期寿命之间存在很强的相关性。",
      },
      {
        en: "This theory was widely accepted until new evidence challenged its basic assumption.",
        zh: "这一理论曾被广泛接受，直到新证据质疑了它的基本假设。",
      },
      {
        en: "In the second part of the lecture, we will discuss the implications of these findings.",
        zh: "在讲座的第二部分，我们将讨论这些发现的意义。",
      },
    ],
  },
];

export function getListening(id: string): ListeningSet | undefined {
  return LISTENINGS.find((l) => l.id === id);
}
