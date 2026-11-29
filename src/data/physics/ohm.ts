import type { ChapterLessons } from "../outline"

export const ohmLessons = {
  "s-1": {
    knowledge: [
      {
        title: "控制变量",
        explanation: "研究电流与电压的关系时保持电阻不变；研究电流与电阻的关系时，必须让被研究电阻两端电压保持不变。",
      },
      {
        title: "读图找比例",
        explanation: "同一定值电阻的 $I-U$ 图像为过原点的直线。纵轴为 $I$、横轴为 $U$ 时斜率为 $1/R$；先读坐标轴才能比较电阻。",
      },
    ],
    examPoints: [
      {
        title: "更换电阻后的调节",
        frequency: 4,
        method: "在串联实验电路中，更换定值电阻后调节变阻器，恢复原来定值电阻的电压，再读电流。",
      },
    ],
    pitfalls: [
      {
        cause: "以为电源电压不变就等于被测电压不变",
        guide: "电源电压由串联元件分担，应以被测电阻两端的电压表读数为准。",
        example: "换入更大定值电阻后，要增大串联变阻器的阻值以保持原分压。",
      },
    ],
    exercises: [
      {
        id: "physics-ohm-study-1",
        type: "fill",
        difficulty: "easy",
        featured: false,
        prompt: "保持一个定值电阻不变，其两端电压由 2 V 增至 4 V，电流从 0.1 A 变为多少？",
        answer: "0.2 A。",
        steps: ["温度稳定，电阻不变，电流与电压成正比。","电压变为原来的两倍，电流也变为 $0.1×2=0.2$ A。"],
        tags: ["控制变量"],
      },
      {
        id: "physics-ohm-study-2",
        type: "solution",
        difficulty: "medium",
        featured: true,
        prompt: "用 6 V 电源、定值电阻和变阻器串联探究电流与电阻关系，要求定值电阻两端始终为 2 V。把 5 Ω 换成 10 Ω 后，变阻器应调到多少？",
        answer: "20 Ω。",
        steps: ["换入 10 Ω 时要求电流 $I=2/10=0.2$ A。","变阻器分压 $6-2=4$ V，故 $R=4/0.2=20$ Ω。"],
        tags: ["串联分压","实验设计"],
      },
    ],
  },
  "s-2": {
    knowledge: [
      {
        title: "量与单位",
        explanation: "对同一段定值电阻电路，$I=U/R$。电压以伏特 V、电阻以欧姆 Ω 代入时，电流单位是安培 A。$1\\,\\text{A}=1000\\,\\text{mA}$。",
      },
      {
        title: "变形式的含义",
        explanation: "由测得的电压、电流求电阻可用 $R=U/I$。定值电阻在温度等条件不变时，阻值不随外加电压成比例改变。",
      },
    ],
    examPoints: [
      {
        title: "用单位检查代入式",
        frequency: 4,
        method: "先统一 mA 与 A、kΩ 与 Ω，再列同一支路的等式。",
      },
    ],
    pitfalls: [
      {
        cause: "将欧姆定律变形误作因果关系",
        guide: "要区分比值测量和决定电阻的因素。",
        example: "某定值电阻由 2 V 调至 4 V，电流也加倍，二者比值不变。",
      },
    ],
    exercises: [
    ],
  },
  "s-3": {
    knowledge: [
      {
        title: "伏安法测电阻",
        explanation: "电流表与待测电阻串联，电压表并联在待测电阻两端。每组同时读取 $U$ 与 $I$，用 $R=U/I$ 求阻值。",
      },
      {
        title: "处理多组读数",
        explanation: "对温度稳定的定值电阻，可比较多次测量结果取平均值。灯丝温度随电流改变，研究灯丝时应保留不同状态下的阻值。",
      },
    ],
    examPoints: [
      {
        title: "诊断测量异常",
        frequency: 4,
        method: "先检查量程和单位，再结合电流表、电压表的读数判断是否漏接、断路或测错对象。",
      },
    ],
    pitfalls: [
      {
        cause: "跨越变化状态盲目平均",
        guide: "只对待测量近似不变的多次测量取平均。",
        example: "将小灯泡冷态和热态电阻平均，不能代表两种状态中的任何一种。",
      },
    ],
    exercises: [
      {
        id: "physics-ohm-study-3",
        type: "solution",
        difficulty: "medium",
        featured: false,
        prompt: "某定值电阻两端电压为 2.4 V，电流表读数为 120 mA。求阻值并说明电压表应如何连接。",
        answer: "20 Ω；电压表并联在该电阻两端。",
        steps: ["换算 $120\\,\\text{mA}=0.12\\,\\text{A}$。","用同一电阻的电压和电流求 $R=2.4/0.12=20$ Ω。"],
        tags: ["伏安法"],
      },
      {
        id: "physics-ohm-study-4",
        type: "solution",
        difficulty: "hard",
        featured: true,
        prompt: "测定值电阻时，电流表正确测得 0.20 A，电压表误跨接待测电阻和一个串联的 5 Ω 电阻，读数为 3.0 V。直接计算的结果偏大还是偏小？求待测电阻。",
        answer: "偏大；待测电阻为 10 Ω。",
        steps: ["直接算得 $3.0/0.20=15$ Ω，这对应两电阻的总阻值。","5 Ω 电阻分压 $0.20×5=1.0$ V。","待测电阻实际分压 2.0 V，故阻值为 $2.0/0.20=10$ Ω。"],
        tags: ["测量误差","测量对象"],
      },
    ],
  },
  "s-4": {
    knowledge: [
      {
        title: "串联等效",
        explanation: "串联各处电流相等，总电压为各段电压之和。总电阻 $R=R_1+R_2$，阻值较大的元件分到的电压较大。",
      },
      {
        title: "并联等效",
        explanation: "并联各支路两端电压相等，干路电流为支路电流之和。可用各支路的 $I=U/R$ 单独求电流，再相加。",
      },
    ],
    examPoints: [
      {
        title: "识别串并联并选取等量",
        frequency: 5,
        method: "画出等效电路，标记共用的电流或电压，再分别对各元件列式。",
      },
    ],
    pitfalls: [
      {
        cause: "把干路电流当成并联支路电流",
        guide: "沿接点追踪：分流前是干路，分流后各支路独立。",
        example: "两支路电流为 0.1 A、0.2 A，干路为 0.3 A。",
      },
    ],
    exercises: [
      {
        id: "physics-ohm-study-5",
        type: "fill",
        difficulty: "easy",
        featured: false,
        prompt: "两个 6 Ω 电阻并联接在 3 V 电源上，单条支路电流是多少？",
        answer: "0.5 A。",
        steps: ["并联支路电压都为 3 V。","每支路 $I=3/6=0.5$ A。"],
        tags: ["并联等压"],
      },
      {
        id: "physics-ohm-study-6",
        type: "solution",
        difficulty: "hard",
        featured: true,
        prompt: "6 V 理想电源连接两条并联支路。一支路为 12 Ω，另一支路为未知定值电阻。干路电流为 0.8 A。若断开 12 Ω 支路，求未知电阻及新的干路电流。",
        answer: "未知电阻为 20 Ω，新干路电流为 0.3 A。",
        steps: ["已知支路电流 $6/12=0.5$ A，故未知支路电流为 $0.8-0.5=0.3$ A。","未知电阻 $R=6/0.3=20$ Ω。","断开另一支路后该电阻仍跨接 6 V，其电流 0.3 A 就是新的干路电流。"],
        tags: ["并联分流","电路变化"],
      },
    ],
  },
} satisfies ChapterLessons
