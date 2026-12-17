export type DialogueOption = {
  text: string;
  zh: string;
  correct?: boolean;
  feedback: string;
};

export type DialogueTurn = {
  npc: string;
  npcZh: string;
  options: DialogueOption[];
};

export type DialogueScenario = {
  id: string;
  title: string;
  titleZh: string;
  place: string;
  level: 1 | 2 | 3;
  desc: string;
  icon: "coffee" | "home" | "plane" | "school" | "users";
  turns: DialogueTurn[];
};

export const DIALOGUES: DialogueScenario[] = [
  {
    id: "coffee",
    title: "Ordering at the Café",
    titleZh: "咖啡店点单",
    place: "Bean & Brew 咖啡馆",
    level: 1,
    desc: "从点单、选温度到付款，练一遍最常用的日常服务场景。",
    icon: "coffee",
    turns: [
      {
        npc: "Hi there! Welcome to Bean & Brew. What can I get for you today?",
        npcZh: "你好！欢迎光临 Bean & Brew。今天想喝点什么？",
        options: [
          {
            text: "I'd like a medium latte, please.",
            zh: "请给我一杯中杯拿铁。",
            correct: true,
            feedback: "点单时用 I'd like ... 最自然得体，medium 表示中杯。",
          },
          {
            text: "Give me a coffee now.",
            zh: "现在给我一杯咖啡。",
            feedback: "Give me ... 听起来像命令，在店里点单显得生硬，尽量用 I'd like / Could I have ...。",
          },
          {
            text: "Where is the coffee?",
            zh: "咖啡在哪里？",
            feedback: "这句是在问咖啡在哪里，没有回应店员的点单询问。",
          },
        ],
      },
      {
        npc: "Sure, a medium latte. Would you like that hot or iced?",
        npcZh: "好的，一杯中杯拿铁。要热的还是冰的？",
        options: [
          {
            text: "Iced, please. And could you make it with oat milk?",
            zh: "冰的，谢谢。可以换成燕麦奶吗？",
            correct: true,
            feedback: "Iced, please 简洁回应选择；追加要求时用 could you ... 很礼貌。",
          },
          {
            text: "Yes, I like coffee very much.",
            zh: "是的，我非常喜欢咖啡。",
            feedback: "店员问的是冷热，回答喜好属于答非所问。",
          },
          {
            text: "No, thanks.",
            zh: "不用了，谢谢。",
            feedback: "回答 No, thanks 会被理解为不要这杯咖啡了，而不是选择温度。",
          },
        ],
      },
      {
        npc: "Of course. Anything else? Our almond croissants just came out of the oven.",
        npcZh: "没问题。还需要别的吗？我们的杏仁可颂刚出炉。",
        options: [
          {
            text: "That sounds great. I'll take one, please.",
            zh: "听起来不错，我要一个。",
            correct: true,
            feedback: "用 That sounds great 回应推荐 + I'll take one 表示购买，自然又礼貌。",
          },
          {
            text: "No, I don't like ovens.",
            zh: "不，我不喜欢烤箱。",
            feedback: "没有理解店员是在推荐刚出炉的可颂，回答偏离了话题。",
          },
          {
            text: "Croissant is a kind of bread, right?",
            zh: "可颂是一种面包，对吧？",
            feedback: "这句是在确认词义，没有回应店员的推荐，对话会显得不自然。",
          },
        ],
      },
      {
        npc: "Great choice! That'll be eight fifty. Are you paying by card or cash?",
        npcZh: "好选择！一共八块五。刷卡还是现金？",
        options: [
          {
            text: "By card, please. Here you go.",
            zh: "刷卡，谢谢。给您。",
            correct: true,
            feedback: "询问支付方式时，直接回答 By card, please 并递上卡，简洁自然。",
          },
          {
            text: "I have a card in my pocket.",
            zh: "我口袋里有一张卡。",
            feedback: "答句没有表明要用哪种方式支付，店员还得再问一次。",
          },
          {
            text: "How much did you say?",
            zh: "你说多少钱？",
            feedback: "没听清价格可以请店员重复，但店员问的是支付方式，这里应直接回答。",
          },
        ],
      },
      {
        npc: "Perfect. Your latte will be ready at the counter in a moment. Enjoy!",
        npcZh: "好了。您的拿铁马上就好，请到柜台取。请慢用！",
        options: [
          {
            text: "Thanks! Have a nice day.",
            zh: "谢谢！祝你今天愉快。",
            correct: true,
            feedback: "离开前用 Have a nice day 回应，友好自然。",
          },
          {
            text: "OK, goodbye forever.",
            zh: "好，永别了。",
            feedback: "forever 用在这里非常夸张、不自然。",
          },
          {
            text: "Yes, I will enjoy myself.",
            zh: "是的，我会玩得开心。",
            feedback: "逐字翻译的回应让店员难以接话，显得生硬。",
          },
        ],
      },
    ],
  },
  {
    id: "rent",
    title: "Viewing a Flat",
    titleZh: "租房看房",
    place: "两居室公寓",
    level: 2,
    desc: "看房、问细节、礼貌还价——留学生活的必备场景。",
    icon: "home",
    turns: [
      {
        npc: "Hello! Thanks for coming. This is the two-bedroom flat I mentioned. Would you like to look around?",
        npcZh: "你好！感谢你过来。这就是我提到的那套两居室。想四处看看吗？",
        options: [
          {
            text: "Yes, please. Could you show me the kitchen first?",
            zh: "好的，谢谢。能先带我看一下厨房吗？",
            correct: true,
            feedback: "Yes, please 回应邀请，并用 Could you ... 提出请求，客气自然。",
          },
          {
            text: "No. I want to buy it.",
            zh: "不。我想买下它。",
            feedback: "还没看房就拒绝，而且语境是租房不是买房，不自然。",
          },
          {
            text: "Look around what?",
            zh: "看什么？",
            feedback: "没听懂 look around（四处看看），直接反问显得没礼貌。",
          },
        ],
      },
      {
        npc: "The living room faces south, so you'll get plenty of sunlight. Do you like it so far?",
        npcZh: "客厅朝南，采光很好。到目前为止你觉得怎么样？",
        options: [
          {
            text: "Yes, it looks bright and cosy. Is the rent negotiable?",
            zh: "是的，看起来很明亮温馨。租金可以商量吗？",
            correct: true,
            feedback: "先正面回应，再用 Is the rent negotiable?（租金可以商量吗）自然地进入议价。",
          },
          {
            text: "Sunlight is a kind of energy from the sun.",
            zh: "阳光是一种来自太阳的能量。",
            feedback: "在给词下定义，完全没有回应对方的提问。",
          },
          {
            text: "Maybe. How sunny is it in winter?",
            zh: "也许吧。冬天阳光多吗？",
            feedback: "回答含糊且问题偏题，不如直接表达满意再询问租金。",
          },
        ],
      },
      {
        npc: "The monthly rent is 2,400, and that includes water but not electricity.",
        npcZh: "月租 2400，包含水费，不含电费。",
        options: [
          {
            text: "I see. That's a little above my budget. Could you do 2,200?",
            zh: "我明白了。这有点超出我的预算。2200 可以吗？",
            correct: true,
            feedback: "先表示了解，再礼貌还价 Could you do ...?，符合协商习惯。",
          },
          {
            text: "Too expensive. Goodbye.",
            zh: "太贵了。再见。",
            feedback: "直接离开太生硬，租房时通常先尝试商量价格。",
          },
          {
            text: "I don't use electricity.",
            zh: "我不用电。",
            feedback: "回应不合常理，没有就租金进行沟通。",
          },
        ],
      },
      {
        npc: "Hmm, 2,300 would be my best price. The flat was only renovated last year.",
        npcZh: "嗯，2300 是我的底价了。这套房子去年才重新装修过。",
        options: [
          {
            text: "That sounds fair. Could I have a look at the contract?",
            zh: "听起来很合理。我可以看一下合同吗？",
            correct: true,
            feedback: "That sounds fair 表示接受，再提出看合同，推进流程又谨慎。",
          },
          {
            text: "No way, 2,000 or nothing.",
            zh: "不行，就 2000，否则免谈。",
            feedback: "还价时用 or nothing 下最后通牒，语气强硬，容易谈崩。",
          },
          {
            text: "What is a contract?",
            zh: "合同是什么？",
            feedback: "合同是基础词汇，正常沟通中不应出现这样的提问。",
          },
        ],
      },
      {
        npc: "Sure. The lease is for one year, and the deposit is one month's rent. Any questions before you decide?",
        npcZh: "当然。租期一年，押金是一个月房租。决定之前还有什么问题吗？",
        options: [
          {
            text: "Yes — when is the earliest I could move in?",
            zh: "有——我最早什么时候可以入住？",
            correct: true,
            feedback: "询问最早入住时间是很实际的细节问题，句式礼貌得体。",
          },
          {
            text: "No questions. I know everything.",
            zh: "没有问题。我什么都懂。",
            feedback: "过于绝对，看房时通常还会有细节要确认。",
          },
          {
            text: "Can I pay the deposit next year?",
            zh: "我可以明年再交押金吗？",
            feedback: "延迟一年交押金不符合常规，显得不切实际。",
          },
        ],
      },
    ],
  },
  {
    id: "airport",
    title: "At the Airport Check-in",
    titleZh: "机场值机",
    place: "国际机场值机柜台",
    level: 2,
    desc: "出示证件、选座位、托运行李、确认登机口，一气呵成。",
    icon: "plane",
    turns: [
      {
        npc: "Good morning. May I see your passport and booking reference, please?",
        npcZh: "早上好。请出示您的护照和预订编号。",
        options: [
          {
            text: "Good morning. Here you are.",
            zh: "早上好。给您。",
            correct: true,
            feedback: "递证件时说 Here you are（给您），简洁得体。",
          },
          {
            text: "Why do you need my passport?",
            zh: "你为什么需要我的护照？",
            feedback: "值机时询问原因略显不信任，通常直接出示即可。",
          },
          {
            text: "Yes, I have a passport.",
            zh: "是的，我有护照。",
            feedback: "只回答拥有护照而没有递交，未完成对方的请求。",
          },
        ],
      },
      {
        npc: "Thank you. Would you like a window or an aisle seat?",
        npcZh: "谢谢。您想要靠窗还是靠过道的座位？",
        options: [
          {
            text: "An aisle seat, please. I prefer to get up and stretch on long flights.",
            zh: "靠过道的座位，谢谢。长途飞行时我更喜欢起身活动。",
            correct: true,
            feedback: "An aisle seat, please 直接选择，并补充理由，交流自然。",
          },
          {
            text: "A seat near the pilot, please.",
            zh: "请给我一个靠近飞行员的座位。",
            feedback: "驾驶舱附近的座位并不对外出售，说明没理解选项。",
          },
          {
            text: "I don't mind, but my bag is heavy.",
            zh: "我无所谓，但我的包很重。",
            feedback: "没有回答座位偏好，答非所问。",
          },
        ],
      },
      {
        npc: "Certainly. Are you checking any bags today?",
        npcZh: "好的。今天有行李需要托运吗？",
        options: [
          {
            text: "Just this one suitcase. Is it within the weight limit?",
            zh: "就这一个行李箱。它在重量限制内吗？",
            correct: true,
            feedback: "说明托运行李数量，并顺势确认重量限制，贴近真实场景。",
          },
          {
            text: "No, I never check my bags.",
            zh: "不，我从不托运行李。",
            feedback: "与实际情况矛盾且没有提供有效信息，对话无法推进。",
          },
          {
            text: "Bags are expensive these days.",
            zh: "现在包都很贵。",
            feedback: "答非所问，没有回应是否托运行李。",
          },
        ],
      },
      {
        npc: "It's 22 kilos, so you're fine. Here's your boarding pass — boarding starts at 10:20 from Gate 14.",
        npcZh: "22 公斤，没问题。这是您的登机牌——10:20 开始在 14 号登机口登机。",
        options: [
          {
            text: "Great, thank you. Is the gate far from security?",
            zh: "太好了，谢谢。登机口离安检远吗？",
            correct: true,
            feedback: "确认信息后询问登机口位置，是很自然的追问。",
          },
          {
            text: "Gate 14? That's my lucky number!",
            zh: "14 号登机口？那是我的幸运数字！",
            feedback: "只表达情绪，没有确认信息或追问，交流价值低。",
          },
          {
            text: "10:20 is too early for me.",
            zh: "10:20 对我来说太早了。",
            feedback: "曲解登机时间的含义，表达也不自然。",
          },
        ],
      },
      {
        npc: "About a five-minute walk. Have a pleasant flight!",
        npcZh: "步行大约五分钟。祝您旅途愉快！",
        options: [
          {
            text: "Thanks a lot! Have a good day.",
            zh: "非常感谢！祝你今天愉快。",
            correct: true,
            feedback: "对祝福回应 Thanks a lot 并回祝对方，礼貌地道。",
          },
          {
            text: "Yes, the flight is pleasant.",
            zh: "是的，这趟航班很愉快。",
            feedback: "把祝福误当成陈述句来回应，不自然。",
          },
          {
            text: "I don't like flying.",
            zh: "我不喜欢坐飞机。",
            feedback: "此时表达负面情绪不符合语境，也没有回应对方的祝福。",
          },
        ],
      },
    ],
  },
  {
    id: "school",
    title: "Course Enrolment Help",
    titleZh: "选课咨询",
    place: "学生服务中心",
    level: 2,
    desc: "咨询课程要求、确认材料、调整时间——开学季高频对话。",
    icon: "school",
    turns: [
      {
        npc: "Hi, how can I help you today?",
        npcZh: "你好，今天有什么可以帮你的？",
        options: [
          {
            text: "Hi, I'm interested in the introductory statistics course. Is it open to first-year students?",
            zh: "你好，我对统计学入门课很感兴趣。这门课对大一学生开放吗？",
            correct: true,
            feedback: "开门见山说明来意并提问，是咨询场景的标准开场。",
          },
          {
            text: "I don't know.",
            zh: "我不知道。",
            feedback: "没有说明来意，工作人员无从帮忙。",
          },
          {
            text: "Statistics is difficult.",
            zh: "统计学很难。",
            feedback: "只是评价课程，没有提出具体需求。",
          },
        ],
      },
      {
        npc: "Yes, it is. But it fills up quickly. Have you completed a maths course at high school?",
        npcZh: "可以的，不过名额很快就满。你高中修过数学课吗？",
        options: [
          {
            text: "Yes, I took advanced maths in high school. Will that count as a prerequisite?",
            zh: "修过，我高中学的是进阶数学。这算满足先修要求吗？",
            correct: true,
            feedback: "给出相关信息并确认是否满足先修要求，逻辑清晰。",
          },
          {
            text: "Maths? I hate maths.",
            zh: "数学？我讨厌数学。",
            feedback: "表达与选课目标矛盾，也没有回答问题。",
          },
          {
            text: "Why do you ask me that?",
            zh: "你为什么问我这个？",
            feedback: "带有质问语气，不适合咨询场景。",
          },
        ],
      },
      {
        npc: "It should, but you'll need to bring your transcript so we can confirm.",
        npcZh: "应该可以，不过你需要带成绩单来让我们确认。",
        options: [
          {
            text: "Got it. Should I bring the original or is a copy fine?",
            zh: "明白了。要带原件，还是复印件也可以？",
            correct: true,
            feedback: "确认细节（原件还是复印件），体现认真准备。",
          },
          {
            text: "What's a transcript?",
            zh: "成绩单是什么？",
            feedback: "成绩单是基础词汇，正常咨询中不应这样提问。",
          },
          {
            text: "OK, I'll bring everything I own.",
            zh: "好的，我把所有家当都带来。",
            feedback: "夸张表达，不自然。",
          },
        ],
      },
      {
        npc: "A copy is fine. Also, the lecture clashes with a lab session — would you prefer the Thursday tutorial instead?",
        npcZh: "复印件就可以。另外，讲座和实验课冲突——你愿意改上周四的辅导课吗？",
        options: [
          {
            text: "Thursday works better for me. Could you help me sign up for that group?",
            zh: "周四更适合我。你能帮我报那个组吗？",
            correct: true,
            feedback: "明确选择时间并请对方协助选组，表达顺畅。",
          },
          {
            text: "Thursday is a day of the week.",
            zh: "周四是一周中的一天。",
            feedback: "给词下定义，没有回答问题。",
          },
          {
            text: "I prefer nothing.",
            zh: "我什么都不想选。",
            feedback: "回应不清楚，无法推进选课。",
          },
        ],
      },
      {
        npc: "Done! You're enrolled in the Thursday group. Anything else I can help with?",
        npcZh: "搞定！你已加入周四的小组。还有什么需要帮忙的吗？",
        options: [
          {
            text: "That's everything, thank you for your help.",
            zh: "就这些，谢谢你的帮助。",
            correct: true,
            feedback: "咨询结束时致谢收尾，简洁礼貌。",
          },
          {
            text: "Yes, tell me more about everything.",
            zh: "有，给我讲讲所有事情。",
            feedback: "要求过于笼统，对方无法理解你想了解什么。",
          },
          {
            text: "No, I'm leaving now.",
            zh: "不，我现在要走了。",
            feedback: "略去感谢，语气显得有些生硬。",
          },
        ],
      },
    ],
  },
  {
    id: "project",
    title: "Group Project Discussion",
    titleZh: "小组作业讨论",
    place: "图书馆讨论室",
    level: 3,
    desc: "分工、定时间、提建议、回应顾虑——雅思口语式的学术讨论。",
    icon: "users",
    turns: [
      {
        npc: "So, we need to finish our presentation on renewable energy by Friday. Any ideas on how to divide the work?",
        npcZh: "我们需要在周五前完成关于可再生能源的展示。大家想想怎么分工？",
        options: [
          {
            text: "I could take the section on solar power and prepare the visuals.",
            zh: "我可以负责太阳能部分并准备演示图表。",
            correct: true,
            feedback: "主动认领任务并提出具体分工，是小组讨论中积极得体的表达。",
          },
          {
            text: "I think renewable energy is good.",
            zh: "我觉得可再生能源很好。",
            feedback: "只是表态，没有回应分工问题。",
          },
          {
            text: "You should do everything.",
            zh: "你应该把所有事都做了。",
            feedback: "把任务推给他人，既不公平也不礼貌。",
          },
        ],
      },
      {
        npc: "That works. I'll handle the wind energy part then. Should we meet on Wednesday to review everything?",
        npcZh: "可以。那我来负责风能部分。我们周三见面一起过一遍怎么样？",
        options: [
          {
            text: "Wednesday afternoon works for me. Let's aim to have drafts ready by then.",
            zh: "周三下午我可以。我们争取在那之前把初稿准备好。",
            correct: true,
            feedback: "确认时间并提出小目标，让讨论更有效率。",
          },
          {
            text: "Any day is fine, whatever.",
            zh: "哪天都行，随便。",
            feedback: "过于随意，缺少明确表态，不利于安排。",
          },
          {
            text: "Wednesday is the middle of the week.",
            zh: "周三是一周的中间。",
            feedback: "答非所问。",
          },
        ],
      },
      {
        npc: "Good point. By the way, I'm worried about the time limit. Our presentation is only ten minutes.",
        npcZh: "说得好。对了，我有点担心时间限制。我们的展示只有十分钟。",
        options: [
          {
            text: "Maybe we should cut one section — we can mention geothermal energy briefly in the conclusion.",
            zh: "也许我们该删掉一个部分——地热能可以在结尾简单提一下。",
            correct: true,
            feedback: "提出建设性的解决方案（删减内容），回应担忧很到位。",
          },
          {
            text: "That's not my problem.",
            zh: "那不是我的问题。",
            feedback: "冷漠推卸责任，破坏团队合作。",
          },
          {
            text: "Ten minutes is ten times one minute.",
            zh: "十分钟就是一分钟的十倍。",
            feedback: "无意义的表述，没有回应对方的担忧。",
          },
        ],
      },
      {
        npc: "Agreed. Could you also double-check the figures for the solar section? I found some confusing data online.",
        npcZh: "同意。你还能再核对一下太阳能部分的数据吗？我在网上看到一些令人困惑的数据。",
        options: [
          {
            text: "Of course. I'll cross-check them with at least two reliable sources.",
            zh: "当然。我会用至少两个可靠来源交叉核对。",
            correct: true,
            feedback: "接受请求并给出具体做法（核实两个可靠来源），专业可信。",
          },
          {
            text: "I already checked everything.",
            zh: "我已经全都核对过了。",
            feedback: "敷衍拒绝，没有回应对方对数据的担忧。",
          },
          {
            text: "Figures are just numbers.",
            zh: "数字而已，没什么大不了。",
            feedback: "轻描淡写的回应显得不重视项目质量。",
          },
        ],
      },
      {
        npc: "Perfect. I think we're in good shape. Let's call it a day then.",
        npcZh: "完美。我觉得准备得差不多了。今天就到这儿吧。",
        options: [
          {
            text: "Sounds good. I'll message everyone once the draft is done.",
            zh: "好的。初稿完成后我会通知大家。",
            correct: true,
            feedback: "Sounds good 表示同意，并说明下一步行动，收尾清晰。",
          },
          {
            text: "Call it what?",
            zh: "叫它什么？",
            feedback: "没理解 call it a day（今天就到这里），字面反问显得困惑。",
          },
          {
            text: "No, let's keep working until midnight.",
            zh: "不，我们一直干到半夜吧。",
            feedback: "无视对方的提议，表达也不够礼貌。",
          },
        ],
      },
    ],
  },
];

export function getDialogue(id: string): DialogueScenario | undefined {
  return DIALOGUES.find((d) => d.id === id);
}
