import type { Exercise } from '../../types/curriculum'

export const absoluteExercises: Exercise[] = [
  {
    id: 'math-absolute-1', type: 'choice', difficulty: 'easy', featured: false,
    prompt: "数轴上表示 $-6$ 的点到原点的距离是多少个单位长度？",
    options: ["$-6$","$0$","$6$","$12$"],
    correctOption: 2,
    answer: "6 个单位长度。",
    steps: ["从 $-6$ 向右走到 $0$，经过 6 个单位长度。","因此 $|-6|=6$。"],
    tags: ["数轴","绝对值"],
  },
  {
    id: 'math-absolute-2', type: 'fill', difficulty: 'medium', featured: true,
    prompt: "若 $|a|=4$ 且 $a<0$，则 $|a-3|$ 等于多少？",
    answer: "$7$",
    steps: ["到原点距离为 4 的数有 $4$ 和 $-4$。由 $a<0$ 可确定 $a=-4$。","代入得 $|a-3|=|-4-3|=|-7|=7$。"],
    tags: ["绝对值","分类讨论"],
  },
  {
    id: 'math-absolute-3', type: 'solution', difficulty: 'hard', featured: true,
    prompt: "在数轴上，$x$ 到 $-2$ 和 $4$ 的距离之和最小是多少？写出所有满足条件的 $x$。",
    answer: "最小值为 $6$，此时 $-2≤x≤4$。",
    steps: ["两定点间距离为 $4-(-2)=6$。","点在两定点之间或恰在端点时，两段距离正好拼成这段长度。","点在区间外时，多走的路程是它到较近端点距离的两倍，因此距离和大于 6。"],
    tags: ["数形结合","距离最小值"],
  },
]

export const pythagorasExercises: Exercise[] = [
  {
    id: 'math-pythagoras-1', type: 'choice', difficulty: 'easy', featured: false,
    prompt: "直角三角形的两条直角边分别长 6 cm、8 cm，斜边长多少？",
    options: ["7 cm","10 cm","12 cm","14 cm"],
    correctOption: 1,
    answer: "10 cm。",
    steps: ["设斜边长为 $c$ cm，则 $c^2=6^2+8^2=100$。","长度为正，故 $c=10$。"],
    tags: ["勾股定理","斜边"],
  },
  {
    id: 'math-pythagoras-2', type: 'fill', difficulty: 'medium', featured: true,
    prompt: "一架长 13 m 的梯子斜靠在竖直墙面上，梯脚距墙 5 m。梯顶距水平地面多少米？",
    answer: "12 m。",
    steps: ["墙面与地面垂直，梯子是斜边。设所求高度为 $h$ m。","$h^2=13^2-5^2=144$，取正值得 $h=12$。"],
    tags: ["直角三角形建模"],
  },
  {
    id: 'math-pythagoras-3', type: 'solution', difficulty: 'hard', featured: true,
    prompt: "长方体长、宽、高分别为 6、4、3。一只蚂蚁沿表面从一个顶点爬到相对顶点，最短路程是多少？",
    answer: "$\\sqrt{85}$。",
    steps: ["沿相邻面展开，把折线路径拉直。按合并哪两条棱长，有三种不同的展开矩形。","三条候选对角线长度的平方为 $(6+4)^2+3^2=109$、$(6+3)^2+4^2=97$、$(4+3)^2+6^2=85$。","第三种最小，最短路程为 $\\sqrt{85}$。"],
    tags: ["展开图","勾股定理"],
  },
]
