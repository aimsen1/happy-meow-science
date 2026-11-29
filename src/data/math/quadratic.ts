import type { ChapterLessons } from "../outline"

export const quadraticLessons = {
  "s-1": {
    knowledge: [
      {
        title: "顶点与最值",
        explanation: "二次函数的一般式为 $y=ax^2+bx+c$，其中 $a\\ne0$。化为 $y=a(x-h)^2+k$ 后，$a>0$ 时有最小值 $k$，$a<0$ 时有最大值 $k$。",
      },
      {
        title: "增减性要分区间",
        explanation: "当 $a>0$ 时，图像在对称轴左侧随 $x$ 增大而下降，在右侧上升。$a<0$ 时变化方向相反。",
        tip: "比较函数值时，可先比较各点到对称轴的水平距离。",
      },
    ],
    examPoints: [
      {
        title: "配方法与图像平移",
        frequency: 5,
        method: "将平方项和一次项配成完全平方式，再读出顶点、开口与对称轴。",
      },
    ],
    pitfalls: [
      {
        cause: "把向右平移写成加号",
        guide: "若顶点在 $x=h$，括号必须在 $x=h$ 时归零。",
        example: "由 $y=x^2$ 向右平移 3 个单位得到 $y=(x-3)^2$。",
      },
    ],
    exercises: [
      {
        id: "math-quadratic-1",
        type: "fill",
        difficulty: "easy",
        featured: false,
        prompt: "函数 $y=-2(x-3)^2+5$ 的顶点坐标为多少？",
        answer: "$(3,5)$。",
        steps: ["令 $x-3=0$ 得 $x=3$。","代入得 $y=5$，这是函数的最大值。"],
        tags: ["顶点式"],
      },
      {
        id: "math-quadratic-2",
        type: "solution",
        difficulty: "medium",
        featured: true,
        prompt: "把 $y=2x^2-8x+3$ 写成顶点式，并写出最小值。",
        answer: "$y=2(x-2)^2-5$，最小值为 $-5$。",
        steps: ["先提取系数 2，得 $2(x^2-4x)+3$。","配方得 $2[(x-2)^2-4]+3$。因为平方项非负，$x=2$ 时取最小值。"],
        tags: ["配方法"],
      },
      {
        id: "math-quadratic-3",
        type: "solution",
        difficulty: "hard",
        featured: true,
        prompt: "抛物线过 $(1,0)$、$(5,0)$、$(0,5)$。求解析式，并比较 $x=-1$ 与 $x=6$ 时的函数值。",
        answer: "$y=(x-1)(x-5)$；$y(-1)>y(6)$。",
        steps: ["由两个零点设 $y=a(x-1)(x-5)$，代入 $(0,5)$ 得 $a=1$。","对称轴为 $x=3$，开口向上。","两点到轴的水平距离分别为 4、3，所以前者函数值更大。"],
        tags: ["待定系数法","对称性"],
      },
    ],
  },
  "s-2": {
    knowledge: [
      {
        title: "交点与方程的根",
        explanation: "抛物线与 $x$ 轴相交处的纵坐标为 0，因此交点横坐标是 $ax^2+bx+c=0$ 的实数根。",
      },
      {
        title: "判别式",
        explanation: "设 $\\Delta=b^2-4ac$。当它大于、等于、小于 0 时，图像与 $x$ 轴分别有两个、一个、零个公共点。",
      },
    ],
    examPoints: [
      {
        title: "由图像求参数范围",
        frequency: 4,
        method: "把交点个数翻译成判别式条件；还要保留二次项系数非零等原条件。",
      },
    ],
    pitfalls: [
      {
        cause: "把与水平直线的交点当成零点",
        guide: "求与 $y=m$ 的交点时应先列 $ax^2+bx+c=m$。",
        example: "求 $y=x^2$ 与 $y=4$ 的交点，横坐标为 $\\pm2$。",
      },
    ],
    exercises: [
      {
        id: "math-quadratic-4",
        type: "fill",
        difficulty: "easy",
        featured: false,
        prompt: "图像 $y=(x+1)(x-4)$ 与 $x$ 轴的交点有几个？",
        answer: "2 个。",
        steps: ["令两个因式分别等于零，得 $x=-1$ 或 $x=4$。","两根不同，所以有两个交点。"],
        tags: ["零点"],
      },
      {
        id: "math-quadratic-5",
        type: "solution",
        difficulty: "medium",
        featured: false,
        prompt: "若 $y=x^2-6x+k$ 与 $x$ 轴只有一个公共点，求 $k$。",
        answer: "$k=9$。",
        steps: ["令 $y=0$，只有一个公共点表示判别式为零。","$36-4k=0$，解得 $k=9$。"],
        tags: ["判别式"],
      },
      {
        id: "math-quadratic-6",
        type: "solution",
        difficulty: "hard",
        featured: true,
        prompt: "直线 $y=m$ 与 $y=(x-2)^2-1$ 相交于 A、B，且 $AB=6$。求 $m$。",
        answer: "$m=8$。",
        steps: ["两交点在同一水平线上，关于 $x=2$ 对称，各距对称轴 3 个单位。","交点横坐标为 $-1$、5。代入任一点，$m=3^2-1=8$。"],
        tags: ["交点","对称性"],
      },
    ],
  },
  "s-3": {
    knowledge: [
      {
        title: "建立实际模型",
        explanation: "先规定自变量、单位与允许范围，再写出数量关系。面积、利润等问题常化为有限区间内求二次函数最大值。",
      },
      {
        title: "定义域内的最值",
        explanation: "顶点横坐标位于可行区间内时，将顶点和端点纳入比较。顶点在区间外时，利用单调性比较端点。",
      },
    ],
    examPoints: [
      {
        title: "实际问题的可行范围",
        frequency: 5,
        method: "设元、列函数、写范围、比较可行值，并给结论补上单位。",
      },
    ],
    pitfalls: [
      {
        cause: "忽略实际条件直接取顶点",
        guide: "若数量必须取整数，要检查顶点附近的可行整数。",
        example: "若最佳实数解为 3.4 件，应对 3 件与 4 件分别计算。",
      },
    ],
    exercises: [
      {
        id: "math-quadratic-7",
        type: "fill",
        difficulty: "easy",
        featured: false,
        prompt: "矩形周长为 20 m，长为 $x$ m。用 $x$ 表示面积。",
        answer: "$S=x(10-x)$，$0<x<10$。",
        steps: ["一长一宽的和为 10 m，故宽为 $10-x$ m。","长乘宽得面积，两边长必须为正。"],
        tags: ["面积建模"],
      },
      {
        id: "math-quadratic-8",
        type: "solution",
        difficulty: "medium",
        featured: true,
        prompt: "一面靠墙，用 24 m 围栏围成矩形的另外三边。墙足够长，最大面积是多少？",
        answer: "72 m²。",
        steps: ["设垂直墙的一条边长为 $x$，则平行墙的一边为 $24-2x$。","$S=x(24-2x)=-2(x-6)^2+72$。","当 $x=6$ m 时第三边为 12 m，可行且面积最大。"],
        tags: ["二次函数最值"],
      },
      {
        id: "math-quadratic-9",
        type: "solution",
        difficulty: "hard",
        featured: true,
        prompt: "每本练习册的成本为 6 元，售价 $p$ 在 8～12 元时，日销量为 $40-2p$ 本。若售价取整数，求最大日利润。",
        answer: "售价 12 元时，日利润为 96 元。",
        steps: ["利润为 $(p-6)(40-2p)=-2(p-13)^2+98$。","顶点 $p=13$ 超出允许范围；在 $8≤p≤12$ 上，利润随售价增大而增加。","取可行端点 $p=12$，利润 $(12-6)(40-24)=96$ 元。"],
        tags: ["利润","区间最值"],
      },
    ],
  },
} satisfies ChapterLessons
