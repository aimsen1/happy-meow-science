import type { Exercise } from '../../types/curriculum'

export const ohmExercises: Exercise[] = [
  {
    id: 'physics-ohm-1', type: 'choice', difficulty: 'easy', featured: false,
    prompt: "一个 20 Ω 的定值电阻两端电压为 6 V，流过它的电流是多少？",
    options: ["0.3 A","3 A","14 A","120 A"],
    correctOption: 0,
    answer: "0.3 A。",
    steps: ["选取该电阻作为研究对象。","由 $I=U/R$，得 $I=6/20=0.3$ A。"],
    tags: ["欧姆定律"],
  },
  {
    id: 'physics-ohm-2', type: 'fill', difficulty: 'medium', featured: true,
    prompt: "两个定值电阻 10 Ω 和 20 Ω 串联接入 6 V 电源。20 Ω 电阻两端电压为多少伏？",
    answer: "4 V。",
    steps: ["串联总电阻为 $10+20=30$ Ω，电流为 $6/30=0.2$ A。","串联电路各处电流相等，故 $U_2=0.2×20=4$ V。"],
    tags: ["串联分压","欧姆定律"],
  },
  {
    id: 'physics-ohm-3', type: 'solution', difficulty: 'hard', featured: true,
    prompt: "电源电压恒为 12 V，20 Ω 定值电阻与 0～100 Ω 滑动变阻器串联。电流表量程为 0～0.3 A，并联在变阻器两端的电压表量程为 0～9 V。变阻器允许接入的阻值范围是多少？电表均视为理想电表。",
    answer: "$20\\,Ω≤R≤60\\,Ω$。",
    steps: ["电流表限制给出 $12/(20+R)≤0.3$，解得 $R≥20$ Ω。","变阻器两端电压 $U_R=12R/(20+R)≤9$，解得 $R≤60$ Ω。","与变阻器自身范围取交集，允许范围为 20～60 Ω，两个端点均可取。"],
    tags: ["量程","动态电路"],
  },
]
