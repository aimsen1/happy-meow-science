import type { ChapterLessons } from "../outline"

export const particleLessons = {
  "s-1": {
    knowledge: [
      {
        title: "粒子与物质",
        explanation: "构成物质的微粒有分子、原子和离子。由分子构成的纯净物，其化学性质由相应分子保持；不能把单个微粒当作具有整块物质的颜色或形状。",
      },
      {
        title: "变化中的粒子",
        explanation: "物理变化中，微粒间隔或排列可以改变。化学反应中，原子重新组合，可能形成新的分子；在化学变化中原子本身不再分成其他原子。",
      },
    ],
    examPoints: [
      {
        title: "从粒子图识别变化",
        frequency: 4,
        method: "先看图例，再比较反应前后每个粒子包含的原子种类、个数和组合方式。",
      },
    ],
    pitfalls: [
      {
        cause: "用间距变化断言发生化学变化",
        guide: "找是否形成了新的物质或不同组合的粒子。",
        example: "水蒸发后水分子间隔变大，但每个水分子的组成仍为 $\\ce{H2O}$。",
      },
    ],
    exercises: [
      {
        id: "chem-particles-1",
        type: "choice",
        difficulty: "easy",
        featured: false,
        prompt: "液态水变为水蒸气时，下列哪一项保持不变？",
        options: ["水的体积","水分子的组成","分子间的平均距离","水的状态"],
        answer: "水分子的组成。",
        steps: ["蒸发是物理变化，水分子间距和运动状态会变化。","同一个水分子仍由两个氢原子和一个氧原子构成。"],
        tags: ["分子","物理变化"],
      },
      {
        id: "chem-particles-2",
        type: "solution",
        difficulty: "medium",
        featured: false,
        prompt: "香味可从房间一端逐渐传到另一端。用粒子观点解释，再说明这一现象能否证明分子本身在变大。",
        answer: "气味物质的微粒不停运动并扩散；现象不能证明分子变大。",
        steps: ["气味物质的微粒由浓度较高的区域逐渐向外扩散。","分布范围扩大是大量微粒运动的结果，单个分子大小无需改变。"],
        tags: ["微粒运动"],
      },
      {
        id: "chem-particles-3",
        type: "solution",
        difficulty: "hard",
        featured: true,
        prompt: "密闭容器中起初有 2 个甲分子和 1 个乙分子。甲每个含 2 个 A 原子，乙每个含 2 个 B 原子。反应后只有 2 个完全相同的丙分子，写出丙分子的组成并判断丙是单质还是化合物。",
        answer: "每个丙分子含 2 个 A 和 1 个 B 原子，若 A、B 为不同元素，丙是化合物。",
        steps: ["起初共有 $2×2=4$ 个 A 原子和 2 个 B 原子。","反应后全部原子分配到两个相同分子，各含 $4/2=2$ 个 A 和 $2/2=1$ 个 B。","丙是由两种元素组成的纯净物。"],
        tags: ["微观示意图","原子守恒"],
      },
    ],
  },
  "s-2": {
    knowledge: [
      {
        title: "原子的电性",
        explanation: "原子核带正电，核外电子带负电。中性原子中，质子数等于核外电子数，正负电荷总量相等。中子不带电。",
      },
      {
        title: "离子电荷数",
        explanation: "原子失去电子形成阳离子，得到电子形成阴离子。离子电荷数等于质子数与电子数的差，注意差值的正负。",
      },
    ],
    examPoints: [
      {
        title: "由核内外粒子数判断电性",
        frequency: 5,
        method: "先把质子数记为正电荷数，再减去电子数；不要把中子计入电荷。",
      },
    ],
    pitfalls: [
      {
        cause: "把核外电子总数当成质子数",
        guide: "只有中性原子才一定相等。",
        example: "有 12 个质子、10 个电子的粒子带两个单位正电荷。",
      },
    ],
    exercises: [
      {
        id: "chem-particles-4",
        type: "fill",
        difficulty: "easy",
        featured: false,
        prompt: "中性氧原子有 8 个质子，它有多少个核外电子？",
        answer: "8 个。",
        steps: ["中性原子的正负电荷量相等。","每个质子和电子的电荷量大小相同，故电子数等于质子数 8。"],
        tags: ["核电荷数"],
      },
      {
        id: "chem-particles-5",
        type: "solution",
        difficulty: "medium",
        featured: true,
        prompt: "某粒子有 17 个质子、18 个电子。写出其离子符号，说明中性原子在形成该离子时电子数如何变化。",
        answer: "$\\ce{Cl-}$；比中性氯原子多 1 个电子。",
        steps: ["17 个质子决定它属于氯元素。","电荷数为 $17-18=-1$，因此中性氯原子得到一个电子。"],
        tags: ["离子符号"],
      },
      {
        id: "chem-particles-6",
        type: "solution",
        difficulty: "hard",
        featured: true,
        prompt: "X 的二价阳离子与 Y 的一价阴离子各有 10 个电子。求 X、Y 的质子数，并写出由两者形成的电中性化合物的化学式。",
        answer: "X 为镁，质子数 12；Y 为氟，质子数 9；化学式为 $\\ce{MgF2}$。",
        steps: ["X 失去两个电子后有 10 个，中性 X 有 12 个电子，故有 12 个质子。","Y 得到一个电子后有 10 个，中性 Y 有 9 个电子，即氟。","1 个二价镁离子与 2 个一价氟离子的电荷相抵。"],
        tags: ["电子得失","电中性"],
      },
    ],
  },
  "s-3": {
    knowledge: [
      {
        title: "元素的判据",
        explanation: "元素是具有相同质子数的一类原子的总称。质子数决定元素种类；原子成为离子时仍属于同一元素。",
      },
      {
        title: "符号与层次",
        explanation: "元素符号第一个字母大写，有第二个字母时小写。谈物质的组成用“元素”；谈具体微粒的构成可说“几个原子”。",
      },
    ],
    examPoints: [
      {
        title: "区分符号中的数字",
        frequency: 4,
        method: "符号前面的数字表示微粒数，化学式中右下角的数字表示一个分子中相应原子个数。",
      },
    ],
    pitfalls: [
      {
        cause: "把元素数目与原子个数混在一起",
        guide: "先确定描述的是宏观组成还是单个分子的构成。",
        example: "水由氢、氧两种元素组成；一个水分子由三个原子构成。",
      },
    ],
    exercises: [
      {
        id: "chem-particles-7",
        type: "fill",
        difficulty: "easy",
        featured: false,
        prompt: "区分碳元素和氧元素的根本依据是原子的什么数目不同？",
        answer: "质子数。",
        steps: ["元素的定义以原子核内的质子数为依据。","碳与氧的质子数不同，所以是不同元素。"],
        tags: ["元素定义"],
      },
      {
        id: "chem-particles-8",
        type: "solution",
        difficulty: "medium",
        featured: false,
        prompt: "说明 $\\ce{2O}$ 和 $\\ce{O2}$ 在微观含义上的区别。",
        answer: "前者表示两个氧原子，后者可表示一个氧分子。",
        steps: ["元素符号前的 2 表示两个独立计数的原子。","右下角的 2 表示一个氧分子由两个氧原子构成。"],
        tags: ["化学符号"],
      },
      {
        id: "chem-particles-9",
        type: "solution",
        difficulty: "hard",
        featured: true,
        prompt: "样品中只有氧分子和臭氧分子（$\\ce{O3}$）。有人认为它只含氧元素，所以一定是纯净物。判断并说明元素种类、物质种类和分子种类。",
        answer: "样品是混合物；含 1 种元素、2 种物质、2 种分子。",
        steps: ["两种分子的原子都属于氧元素，元素种类只有一种。","氧分子和臭氧分子的构成不同，分别对应氧气和臭氧两种单质。","两种物质共存属于混合物，因此只含一种元素不足以判定纯净物。"],
        tags: ["单质","纯净物与混合物"],
      },
    ],
  },
} satisfies ChapterLessons
