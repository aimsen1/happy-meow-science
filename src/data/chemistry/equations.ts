import type { ChapterLessons } from "../outline"

export const equationLessons = {
  "s-1": {
    knowledge: [
      {
        title: "质量守恒的范围",
        explanation: "在化学反应中，参加反应的各物质质量总和等于生成的各物质质量总和。容器、未反应的剩余物和催化剂的质量要按同一边界分别核算。",
      },
      {
        title: "微观原因",
        explanation: "化学反应中原子的种类、各类原子的数目和质量保持不变。分子的数目可以改变，不能直接用反应前后分子数相等来配平。",
      },
    ],
    examPoints: [
      {
        title: "从称量差追踪气体",
        frequency: 5,
        method: "先确定天平称量的范围，再列进入、逸出物质的质量。封闭体系中总质量保持不变。",
      },
    ],
    pitfalls: [
      {
        cause: "把未参加反应的物质算入反应物消耗量",
        guide: "用反应前后质量差得到消耗量。",
        example: "10 g 固体反应后还剩 2 g 同种固体，只消耗了 8 g。",
      },
    ],
    exercises: [
    ],
  },
  "s-2": {
    knowledge: [
      {
        title: "配平与化学式",
        explanation: "左侧写反应物，右侧写生成物。先确保化学式正确，再仅用式前的化学计量数，使等号或反应箭头两侧各元素原子数分别相等。",
      },
      {
        title: "读出反应意义",
        explanation: "计量数表示相应微粒的数目比。由化学式的相对质量和计量数相乘，可得到参加反应的物质与生成物之间的质量比。",
      },
    ],
    examPoints: [
      {
        title: "配平后逐种元素复核",
        frequency: 4,
        method: "选只出现在两种物质中的元素先配，再数其他元素，最后将系数化为最简整数比。",
      },
    ],
    pitfalls: [
      {
        cause: "为配平而改动化学式下标",
        guide: "下标改动往往改变物质种类，只能改式前系数。",
        example: "将 $\\ce{H2O}$ 改为 $\\ce{H2O2}$ 就由水变为过氧化氢。",
      },
    ],
    exercises: [
      {
        id: "chem-equations-1",
        type: "fill",
        difficulty: "easy",
        featured: false,
        prompt: "在 $\\ce{2H2 + O2 -> 2H2O}$ 中，反应物氢分子与氧分子的数目比是多少？",
        answer: "2∶1。",
        steps: ["数目比读化学式前的计量数。","氢气前为 2，氧气前省略的计量数为 1。"],
        tags: ["化学计量数"],
      },
      {
        id: "chem-equations-2",
        type: "solution",
        difficulty: "medium",
        featured: false,
        prompt: "配平 $\\ce{Fe + O2 -> Fe3O4}$，写出最简整数系数及每种原子的核对结果。",
        answer: "系数为 3、2、1。",
        steps: ["以 1 个 $\\ce{Fe3O4}$ 为基准，右侧有 3 个 Fe 和 4 个 O。","左侧需 3 个 Fe 原子和 2 个氧分子；两侧 Fe、O 原子数分别都是 3、4。"],
        tags: ["配平"],
      },
      {
        id: "chem-equations-3",
        type: "solution",
        difficulty: "hard",
        featured: true,
        prompt: "某反应的表示式为 $\\ce{C2H6 + O2 -> CO2 + H2O}$。写出最简整数系数，并判断反应前后分子总数是否相同。",
        answer: "系数 2、7、4、6；分子数由 9 变为 10。",
        steps: ["先以 1 个乙烷分子为基准，得 2 个二氧化碳和 3 个水分子。","右侧共有 $2×2+3=7$ 个氧原子，需 3.5 个氧分子的计量数；全部乘 2 得整数比。","左侧 $2+7=9$，右侧 $4+6=10$。分子数可变，各元素原子数守恒。"],
        tags: ["配平","微观计数"],
      },
    ],
  },
  "s-3": {
    knowledge: [
      {
        title: "从方程式建立质量比",
        explanation: "根据配平的方程式，把每种物质的相对分子质量乘以它的计量数，得到质量比。设未知量后，按同一反应的质量比例列式。",
      },
      {
        title: "有效质量",
        explanation: "若试样含惰性杂质，应先用试样质量乘纯度求有效反应物质量。若一种反应物过量，计算以实际消耗的量为准。",
      },
    ],
    examPoints: [
      {
        title: "纯度与产物质量的换算",
        frequency: 4,
        method: "先扣除不参加反应的杂质，用纯物质质量列比例，最后核对单位和守恒。",
      },
    ],
    pitfalls: [
      {
        cause: "直接把气体质量比当作分子数比",
        guide: "分子数比还须乘相应微粒的相对质量才能得到质量比。",
        example: "水分解时生成氢气与氧气的分子数比为 2∶1，质量比为 1∶8。",
      },
    ],
    exercises: [
      {
        id: "chem-equations-4",
        type: "fill",
        difficulty: "easy",
        featured: false,
        prompt: "已知氢、氧相对原子质量分别为 1、16。18 g 水完全电解，生成多少克氢气？",
        answer: "2 g。",
        steps: ["按 $\\ce{2H2O -> 2H2 + O2}$，36 份质量的水生成 4 份质量的氢气。","所求质量为 $18×4/36=2$ g。"],
        tags: ["质量比"],
      },
      {
        id: "chem-equations-5",
        type: "solution",
        difficulty: "medium",
        featured: true,
        prompt: "20 g 含惰性杂质的石灰石含碳酸钙 80%，与足量稀盐酸完全反应。求二氧化碳质量。已知碳酸钙相对质量 100，二氧化碳为 44。",
        answer: "7.04 g。",
        steps: ["有效碳酸钙质量是 $20×80\\%=16$ g。","由 $\\ce{CaCO3 + 2HCl -> CaCl2 + H2O + CO2}$，碳酸钙与二氧化碳质量比为 100∶44。","生成 $16×44/100=7.04$ g 二氧化碳。"],
        tags: ["样品纯度","比例计算"],
      },
      {
        id: "chem-equations-6",
        type: "solution",
        difficulty: "hard",
        featured: true,
        prompt: "某体系只有氢气、氧气、水。反应前有 5 g 氢气和 32 g 氧气，充分反应生成水。求剩余反应物种类、质量与生成水的质量。",
        answer: "剩余氢气 1 g，生成水 36 g。",
        steps: ["由 $\\ce{2H2 + O2 -> 2H2O}$，反应质量比 $4:32:36$。","消耗 32 g 氧气只需 4 g 氢气，氧气先用完，氢气剩余 $5-4=1$ g。","生成水 $4+32=36$ g，核对总质量 $36+1=5+32$ g。"],
        tags: ["过量判断","质量守恒"],
      },
    ],
  },
} satisfies ChapterLessons
