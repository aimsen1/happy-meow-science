import type { Exercise } from '../../types/curriculum'

export const conservationExercises: Exercise[] = [
  {
    id: 'chemistry-conservation-1', type: 'choice', difficulty: 'easy', featured: false,
    prompt: "在化学反应前后，下列哪一项一定保持不变？",
    options: ["分子种类","分子总数","各元素的原子数目","物质种类"],
    correctOption: 2,
    answer: "各元素的原子数目。",
    steps: ["化学反应的微观过程是原子重新组合。","每种元素的原子数目保持不变，但分子的种类和数目可能改变。"],
    tags: ["质量守恒","微观粒子"],
  },
  {
    id: 'chemistry-conservation-2', type: 'fill', difficulty: 'medium', featured: true,
    prompt: "在密闭容器中，4 g 氢气与足量氧气恰好生成 36 g 水。参加反应的氧气质量是多少克？",
    answer: "32 g。",
    steps: ["生成物只有水，反应物的总消耗质量等于生成水的质量。","设消耗氧气质量为 $m$，则 $4+m=36$，解得 $m=32$ g。"],
    tags: ["质量守恒","参加反应的质量"],
  },
  {
    id: 'chemistry-conservation-3', type: 'solution', difficulty: 'hard', featured: true,
    prompt: "某纯净物 X 完全燃烧，方程式为 $\\ce{2X + 3O2 -> 2CO2 + 4H2O}$。推断 X 的化学式，并说明 X 中是否含氧。",
    answer: "X 为 $\\ce{CH4O}$，每个分子含 1 个氧原子。",
    steps: ["生成物共有 2 个碳原子、8 个氢原子和 $2×2+4=8$ 个氧原子。","3 个氧分子提供 6 个氧原子，剩余 2 个氧原子来自 2 个 X 分子。","将 X 提供的原子数各除以 2，得到每个 X 含 1 个 C、4 个 H、1 个 O。"],
    tags: ["原子守恒","化学式推断"],
  },
]
