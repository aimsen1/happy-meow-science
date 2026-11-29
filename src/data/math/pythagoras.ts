import type { ChapterLessons } from "../outline"

export const pythagorasLessons = {
  "s-1": {
    knowledge: [
      {
        title: "正方形面积与边长",
        explanation: "以三条边为边长作正方形。两条直角边上的正方形面积和，等于斜边上的正方形面积，即 $a^2+b^2=c^2$。",
        tip: "公式要先确认直角；面积相加后，求斜边还要开正平方根。",
      },
      {
        title: "用割补解释等式",
        explanation: "把四个全等直角三角形放进边长为 $a+b$ 的正方形。移动后两种布局的留白面积分别为 $a^2+b^2$ 和 $c^2$，四个三角形的面积总和始终为 $2ab$。",
      },
    ],
    examPoints: [
      {
        title: "由斜边和一条直角边求另一条边",
        frequency: 4,
        method: "标出斜边后先做平方差，再开平方；用求出的直角边小于斜边检查结果。",
      },
    ],
    pitfalls: [
      {
        cause: "把平方和开方写成边长之和",
        guide: "一般情况下 $\\sqrt{a^2+b^2}$ 不能拆成 $a+b$。",
        example: "两直角边均为 1 时，斜边为 $\\sqrt{2}$，小于 2。",
      },
    ],
    exercises: [
      {
        id: "math-pyth-proof-1",
        type: "fill",
        difficulty: "easy",
        featured: false,
        prompt: "斜边长为 10 cm，一条直角边长为 8 cm，另一条直角边长多少？",
        answer: "6 cm。",
        steps: ["设所求边为 $x$，由勾股定理有 $x^2=10^2-8^2=36$。","长度取正，故 $x=6$ cm。"],
        tags: ["勾股定理"],
      },
      {
        id: "math-pyth-proof-2",
        type: "solution",
        difficulty: "medium",
        featured: true,
        prompt: "边长为 8 的正方形，从一顶点到对角顶点的直线距离比沿两边走少多少？",
        answer: "$16-8\\sqrt{2}$。",
        steps: ["对角线是等腰直角三角形的斜边，$d^2=8^2+8^2=128$。","沿两边的路程为 16，减去直线距离 $8\\sqrt{2}$ 即可。"],
        tags: ["对角线","实际距离"],
      },
      {
        id: "math-pyth-proof-3",
        type: "solution",
        difficulty: "hard",
        featured: true,
        prompt: "一梯长 5 m，初始梯脚距墙 3 m。梯顶沿墙下滑 1 m 后，梯脚沿水平地面向外移动多少？",
        answer: "1 m。",
        steps: ["初始高度 $h=\\sqrt{25-9}=4$ m。","滑动后高为 3 m，此时梯脚距墙 $\\sqrt{25-9}=4$ m。","梯脚移动量是两次水平距离之差 $4-3=1$ m。"],
        tags: ["两次构造直角三角形"],
      },
    ],
  },
  "s-2": {
    knowledge: [
      {
        title: "从三边反推直角",
        explanation: "若三角形的三条边长满足 $a^2+b^2=c^2$，则这个三角形是直角三角形，边 $c$ 所对的角为直角。",
      },
      {
        title: "勾股数",
        explanation: "能构成直角三角形三边的三个正整数称为勾股数。将一组勾股数同时乘同一个正整数，平方等式仍成立。",
        tip: "先排序，再比较较小两边的平方和与最大边的平方。",
      },
    ],
    examPoints: [
      {
        title: "三边判形与作图检验",
        frequency: 4,
        method: "先验三角形成立，再对最长边检验逆定理。等式成立时指出直角所对的边。",
      },
    ],
    pitfalls: [
      {
        cause: "只验证整数倍数就断定直角",
        guide: "检查实际的三边是否按同一比例放大。",
        example: "6、8、11 不是 3、4、5 的同倍数组，且 $36+64≠121$。",
      },
    ],
    exercises: [
      {
        id: "math-pyth-proof-4",
        type: "fill",
        difficulty: "easy",
        featured: false,
        prompt: "三角形的三边为 5、12、13，哪条边所对的角是直角？",
        answer: "长为 13 的边。",
        steps: ["13 是最大边。","$5^2+12^2=169=13^2$，由逆定理可判断直角。"],
        tags: ["勾股定理的逆定理"],
      },
      {
        id: "math-pyth-proof-5",
        type: "solution",
        difficulty: "medium",
        featured: false,
        prompt: "一块三角形木板的边长为 15、20、26 cm。它有直角吗？说明理由。",
        answer: "没有直角。",
        steps: ["三边满足三角形不等式，且最长边为 26 cm。","若为直角三角形，应有 $15^2+20^2=26^2$。左边为 625，右边为 676，条件不成立。"],
        tags: ["三边判形"],
      },
      {
        id: "math-pyth-proof-6",
        type: "solution",
        difficulty: "hard",
        featured: true,
        prompt: "一三角形的三边分别为 $x-1$、$x$、$x+1$，且是直角三角形。求三边。",
        answer: "3、4、5。",
        steps: ["边长为正，所以 $x>1$，最长边为 $x+1$。","列式 $(x-1)^2+x^2=(x+1)^2$，整理得 $x(x-4)=0$。","舍去 $x=0$，取 $x=4$，三边为 3、4、5。"],
        tags: ["列方程","边长条件"],
      },
    ],
  },
} satisfies ChapterLessons
