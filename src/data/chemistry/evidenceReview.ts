import type { Chapter, Exercise, ExerciseEvidence } from '../../types/curriculum'

type EvidenceItem = {
  section: string
  topic: string
  difficulty: Exercise['difficulty']
  prompt: string
  evidence: ExerciseEvidence
  answer: string
  steps: [string, string, ...string[]]
}

const table = (caption: string, headers: string[], rows: string[][]): ExerciseEvidence => ({ kind: 'table', caption, headers, rows })
const bars = (caption: string, unit: string, ticks: number[], data: [string, number][], touching = false): ExerciseEvidence =>
  ({ kind: 'bars', caption, unit, ticks, bars: data, touching })
const plot = (
  caption: string, x: string, y: string, xTicks: number[], yTicks: number[],
  series: Extract<ExerciseEvidence, { kind: 'plot' }>['series'],
): ExerciseEvidence => ({ kind: 'plot', caption, x, y, xTicks, yTicks, series })

const evidenceByUnit: Record<number, EvidenceItem> = {
  1: {
    section: 's-2',
    topic: '吸入空气与呼出气体成分对比',
    difficulty: 'easy',
    prompt: '某小组分别收集一瓶空气和一瓶呼出气体进行对照实验，记录如下表。依据表中现象，推断呼出气体与吸入空气相比，氧气和二氧化碳的含量分别如何变化？',
    evidence: table('吸入空气与呼出气体对照实验记录', ['实验操作', '空气瓶现象', '呼出气体瓶现象'], [
      ['伸入燃着的小木条', '继续平稳燃烧', '很快熄灭'],
      ['滴加等量澄清石灰水并振荡', '无明显变化', '石灰水明显变浑浊'],
      ['对着干燥玻璃片哈气', '玻璃片保持干燥', '出现明显水雾'],
    ]),
    answer: '呼出气体中氧气含量比吸入空气低，二氧化碳和水蒸气含量比吸入空气高。',
    steps: [
      '燃着木条在呼出气体中很快熄灭，说明呼出气体中助燃的 $\\ce{O2}$ 含量明显减少。',
      '澄清石灰水在呼出气体中变浑浊、干燥玻璃片出现水雾，分别证明呼出气体中 $\\ce{CO2}$ 与 $\\ce{H2O}$ 含量更高。',
    ],
  },
  2: {
    section: 's-3',
    topic: '过氧化氢分解速率与催化剂验证',
    difficulty: 'medium',
    prompt: '下表记录了四组等量过氧化氢溶液在不同条件下的实验数据。要证明 $\\ce{MnO2}$ 是催化剂，仅凭第 1、2 组数据够吗？还需结合第 3、4 组说明什么？',
    evidence: table('过氧化氢分解催化剂探究记录（每组均取 10 mL 5% 过氧化氢溶液）', ['组别', '加入固体及质量', '产生 20 mL 氧气用时', '反应后过滤烘干称量'], [
      ['1', '无', '$180\\text{ s}$', '—'],
      ['2', '$\\ce{MnO2}\\ 0.5\\text{ g}$', '$12\\text{ s}$', '$0.5\\text{ g}$'],
      ['3', '取第 2 组回收固体再加新 $\\ce{H2O2}$', '$13\\text{ s}$', '$0.5\\text{ g}$'],
      ['4', '$\\ce{CuO}\\ 0.5\\text{ g}$', '$40\\text{ s}$', '$0.5\\text{ g}$'],
    ]),
    answer: '不够。第 1、2 组只能证明它加快了反应且质量不变，还需第 3 组证明其化学性质在反应前后保持不变；第 4 组说明不同催化剂的催化效果不同。',
    steps: [
      '对比第 1、2 组：加入 $0.5\\text{ g}$ $\\ce{MnO2}$ 使制气时间由 $180\\text{ s}$ 缩至 $12\\text{ s}$，且反应后固体质量仍为 $0.5\\text{ g}$。',
      '催化剂必须满足“一变两不变”（改变化学反应速率，自身质量和化学性质不变），因此需要第 3 组重复催化实验证明化学性质未变。',
    ],
  },
  3: {
    section: 's-2',
    topic: '微观粒子质子数与核外电子数推断',
    difficulty: 'medium',
    prompt: '下表列出了四种微观粒子的质子数与核外电子数。依据表中数据判断哪两种属于同种元素，并指出其中的阳离子和阴离子各是哪一个（写出离子符号）。',
    evidence: table('四种微观粒子结构数据表', ['粒子编号', '质子数', '核外电子数', '中子数'], [
      ['甲', '$11$', '$10$', '$12$'],
      ['乙', '$11$', '$11$', '$12$'],
      ['丙', '$17$', '$18$', '$18$'],
      ['丁', '$10$', '$10$', '$10$'],
    ]),
    answer: '甲与乙质子数均为 $11$，属于同种元素（钠元素）；甲是阳离子 $\\ce{Na+}$，丙是阴离子 $\\ce{Cl-}$。',
    steps: [
      '元素种类由质子数决定：甲、乙质子数都是 $11$，均为钠元素；丁质子数为 $10$（氖原子），与甲电子数虽同但不属同种元素。',
      '质子数大于电子数为阳离子：甲带 $1$ 个单位正电荷，为 $\\ce{Na+}$；质子数小于电子数为阴离子：丙带 $1$ 个单位负电荷，为 $\\ce{Cl-}$。',
    ],
  },
  4: {
    section: 's-3',
    topic: '电解水两极气体体积比',
    difficulty: 'easy',
    prompt: '如图是某次电解水实验中两支玻璃管收集到的气体体积记录。根据柱状图判断 A 管和 B 管分别连接电源的哪一极，并写出检验 B 管气体的方法。',
    evidence: bars('电解水 6 分钟后两极收集气体体积', '体积 / mL', [0, 4, 8, 12, 16, 20], [
      ['A 管气体', 16],
      ['B 管气体', 8],
    ]),
    answer: 'A 管连电源负极（收集 $\\ce{H2}$），B 管连电源正极（收集 $\\ce{O2}$）；用带火星的木条伸入 B 管口，木条复燃即可证明是氧气。',
    steps: [
      '由图读出 $V_A : V_B = 16 : 8 = 2 : 1$，结合“正氧负氢、氢二氧一”，体积较大的是氢气（负极），体积较小的是氧气（正极）。',
      '因此 A 管接负极，B 管接正极；氧气具有助燃性，可用带火星的木条复燃来检验。',
    ],
  },
  5: {
    section: 's-1',
    topic: '密闭容器质量守恒推断反应类型',
    difficulty: 'hard',
    prompt: '在一密闭容器内放入甲、乙、丙、丁四种物质，测得反应前后各物质质量如下表。求待测值 $x$，判断该反应属于哪种基本反应类型，并计算参加反应的甲与乙的质量比。',
    evidence: table('密闭容器反应前后各物质质量表（单位：g）', ['物质', '甲', '乙', '丙', '丁'], [
      ['反应前质量', '$20$', '$15$', '$2$', '$5$'],
      ['反应后质量', '$8$', '$3$', '$26$', '$x$'],
    ]),
    answer: '$x = 5$；属于化合反应；参加反应的甲与乙的质量比为 $1 : 1$。',
    steps: [
      '由质量守恒定律，$20+15+2+5 = 8+3+26+x$，解得 $x = 5$；丁质量未变，可能是催化剂或未参与反应的杂质。',
      '甲减少 $20-8=12\\text{ g}$，乙减少 $15-3=12\\text{ g}$，丙增加 $26-2=24\\text{ g}$，符合“甲 + 乙 $\\to$ 丙”（多变一），为化合反应；甲、乙参加反应质量比为 $12:12=1:1$。',
    ],
  },
  6: {
    section: 's-2',
    topic: '实验室制取二氧化碳酸液选择依据',
    difficulty: 'medium',
    prompt: '为比较稀盐酸与稀硫酸和块状大理石反应制取 $\\ce{CO2}$ 的效果，某同学测得 $60\\text{ s}$ 内产生气体体积曲线（如图）。依据曲线说明为什么实验室选用稀盐酸而不用稀硫酸。',
    evidence: plot('块状大理石分别与稀盐酸、稀硫酸反应产生 CO₂ 体积曲线', '时间 / s', 'CO₂ 体积 / mL', [0, 15, 30, 45, 60], [0, 20, 40, 60, 80], [
      { label: '块状大理石+稀盐酸', points: [[0, 0], [15, 22], [30, 44], [45, 64], [60, 78]] },
      { label: '块状大理石+稀硫酸', points: [[0, 0], [15, 14], [30, 18], [45, 19], [60, 19]] },
    ]),
    answer: '块状大理石与稀盐酸反应速率适中平稳、持续产气便于收集；稀硫酸与大理石生成微溶的 $\\ce{CaSO4}$ 覆盖在大理石表面，导致反应很快停止。',
    steps: [
      '读曲线变化：大理石加稀硫酸在 $15\\text{ s}$ 后曲线几乎变为水平（总量停在 $19\\text{ mL}$），因为生成的微溶物 $\\ce{CaSO4}$ 覆盖在块状大理石表面，阻止酸液继续接触。',
      '块状大理石与稀盐酸在 $0\\sim 60\\text{ s}$ 匀速稳定产气至 $78\\text{ mL}$，反应速率适中，最适合实验室制取与收集 $\\ce{CO2}$。',
    ],
  },
  7: {
    section: 's-1',
    topic: '燃烧三条件的控制变量对比',
    difficulty: 'medium',
    prompt: '下表是探究燃烧条件的薄铜片与热水对照实验记录（白磷着火点 $40\\ ^\\circ\\text{C}$，红磷着火点 $240\\ ^\\circ\\text{C}$）。对比哪两组可说明燃烧需要氧气？对比哪两组可说明温度需达到着火点？',
    evidence: table('燃烧条件控制变量实验记录（热水温度 80 ℃）', ['位置编号', '可燃物', '是否接触氧气', '所处温度', '现象'], [
      ['①', '铜片上白磷', '是', '$80\\ ^\\circ\\text{C}$', '剧烈燃烧产生白烟'],
      ['②', '铜片上红磷', '是', '$80\\ ^\\circ\\text{C}$', '不燃烧'],
      ['③', '热水中白磷', '否', '$80\\ ^\\circ\\text{C}$', '不燃烧'],
      ['④', '热水中白磷通入 $\\ce{O2}$', '是', '$80\\ ^\\circ\\text{C}$', '在水中燃烧'],
    ]),
    answer: '对比 ① 与 ③（或 ③ 与 ④）可说明燃烧需要与氧气接触；对比 ① 与 ② 可说明燃烧需要温度达到可燃物的着火点。',
    steps: [
      '控制变量法每次只改变一个条件：① 与 ③（或 ③ 与 ④）都是 $80\\ ^\\circ\\text{C}$ 的白磷，唯一变量是是否接触氧气，证明需要氧气。',
      '① 与 ② 都接触空气且温度同为 $80\\ ^\\circ\\text{C}$，白磷达到着火点（$40\\ ^\\circ\\text{C}$）燃烧而红磷未达着火点（$240\\ ^\\circ\\text{C}$）不燃烧，证明温度须达着火点。',
    ],
  },
  8: {
    section: 's-2',
    topic: '金属活动性顺序实验推断',
    difficulty: 'medium',
    prompt: '某同学将打磨过的三种金属 X、Y、Z 分别放入稀盐酸和对应盐溶液中，观察记录如下表。请依据表中证据将 X、Y、Z 按金属活动性由强到弱排序，并说明理由。',
    evidence: table('X、Y、Z 三种金属活动性探究记录', ['实验', '金属 X', '金属 Y', '金属 Z'], [
      ['放入稀盐酸中', '产生气泡较快', '产生气泡较慢', '无明显现象'],
      ['放入 $\\ce{CuSO4}$ 溶液中', '表面析出红色固体', '表面析出红色固体', '无明显现象'],
      ['放入 $\\ce{AgNO3}$ 溶液中', '表面析出银白色固体', '表面析出银白色固体', '表面析出银白色固体'],
    ]),
    answer: '金属活动性由强到弱为 $\\text{X} > \\text{Y} > \\text{Z}$。',
    steps: [
      '由与稀盐酸反应可知：X、Y 均能置换出氢气（排在氢前），且 X 产生气泡比 Y 快，故 $\\text{X} > \\text{Y} > \\text{H}$。',
      'Z 不与稀盐酸及 $\\ce{CuSO4}$ 反应，排在铜之后，但能从 $\\ce{AgNO3}$ 中置换出银，故活动性顺序为 $\\text{X} > \\text{Y} > \\text{Z}$。',
    ],
  },
  9: {
    section: 's-2',
    topic: '溶解度曲线读图与降温析晶计算',
    difficulty: 'medium',
    prompt: '如图是 $\\ce{KNO3}$ 与 $\\ce{NaCl}$ 的溶解度曲线。将 $60\\ ^\\circ\\text{C}$ 时含 $100\\text{ g}$ 水的 $\\ce{KNO3}$ 饱和溶液降温至 $20\\ ^\\circ\\text{C}$，求析出晶体的质量，并说明从混有少量 $\\ce{NaCl}$ 的 $\\ce{KNO3}$ 中提纯 $\\ce{KNO3}$ 应选用的方法。',
    evidence: plot('KNO₃ 与 NaCl 在 0~60 ℃ 的溶解度曲线', '温度 / ℃', '溶解度 / g', [0, 20, 40, 60], [0, 30, 60, 90, 120], [
      { label: 'KNO₃', points: [[0, 13.3], [20, 31.6], [40, 63.9], [60, 110]] },
      { label: 'NaCl', points: [[0, 35.7], [20, 36.0], [40, 36.6], [60, 37.3]] },
    ]),
    answer: '析出晶体 $78.4\\text{ g}$；提纯 $\\ce{KNO3}$ 应选用降温结晶（冷却热饱和溶液）法。',
    steps: [
      '由曲线读出 $\\ce{KNO3}$ 在 $60\\ ^\\circ\\text{C}$ 时溶解度为 $110\\text{ g}$，在 $20\\ ^\\circ\\text{C}$ 时为 $31.6\\text{ g}$；溶剂质量始终为 $100\\text{ g}$，故析出晶体 $110 - 31.6 = 78.4\\text{ g}$。',
      '$\\ce{KNO3}$ 溶解度随温度变化极大而 $\\ce{NaCl}$ 变化很小，降温时 $\\ce{KNO3}$ 大量析出而少量 $\\ce{NaCl}$ 留在溶液中，因此用降温结晶法。',
    ],
  },
  10: {
    section: 's-2',
    topic: '酸碱中和滴定 pH 曲线分析',
    difficulty: 'medium',
    prompt: '如图是向某溶液中逐滴加入另一种溶液时测得的 pH 变化曲线。依据曲线判断原烧杯中是酸还是碱，指出恰好完全反应的点对应的横坐标体积，并写出加入 $15\\text{ mL}$ 时溶液中的溶质（假设为 $\\ce{NaOH}$ 与 $\\ce{HCl}$ 反应）。',
    evidence: plot('稀盐酸与稀氢氧化钠溶液中和过程的 pH 曲线', '加入溶液体积 / mL', 'pH', [0, 5, 10, 15, 20], [0, 2, 4, 7, 10, 13], [
      { label: '溶液 pH', points: [[0, 13], [5, 12.2], [9, 11.4], [10, 7], [11, 2.5], [15, 1.8], [20, 1.3]] },
    ]),
    answer: '原烧杯中是碱（$\\ce{NaOH}$ 溶液）；恰好完全反应对应体积为 $10\\text{ mL}$；加入 $15\\text{ mL}$ 时溶质为 $\\ce{NaCl}$ 和过量的 $\\ce{HCl}$。',
    steps: [
      '起点体积为 $0\\text{ mL}$ 时 $\\text{pH}=13>7$，说明原烧杯中盛放的是碱性溶液（$\\ce{NaOH}$），逐滴加入的是稀盐酸。',
      '$\\text{pH}=7$ 对应横坐标 $10\\text{ mL}$ 为恰好完全中和点；加入 $15\\text{ mL}$ 时 $\\text{pH}=1.8<7$，盐酸过量，故溶液中溶质为生成的 $\\ce{NaCl}$ 与剩余的 $\\ce{HCl}$。',
    ],
  },
  11: {
    section: 's-1',
    topic: '常见盐溶液的鉴别证据推断',
    difficulty: 'hard',
    prompt: '实验室有三瓶失去标签的无色溶液，分别是 $\\ce{Na2CO3}$、$\\ce{NaCl}$ 和 $\\ce{Ca(OH)2}$。某同学按表中步骤逐一检验，请根据现象推断甲、乙、丙各是什么溶液，并写出乙与稀盐酸反应的化学方程式。',
    evidence: table('三种无色溶液鉴别实验记录', ['检验操作', '甲溶液', '乙溶液', '丙溶液'], [
      ['滴加无色酚酞溶液', '变红', '变红', '不变色'],
      ['滴加稀盐酸', '无明显气泡', '产生大量气泡', '无明显现象'],
      ['通入 $\\ce{CO2}$ 气体', '变浑浊', '无明显现象', '无明显现象'],
    ]),
    answer: '甲是 $\\ce{Ca(OH)2}$ 溶液，乙是 $\\ce{Na2CO3}$ 溶液，丙是 $\\ce{NaCl}$ 溶液；方程式为 $\\ce{Na2CO3 + 2HCl = 2NaCl + H2O + CO2 ^}$。',
    steps: [
      '滴加酚酞不变色的是中性溶液，故丙为 $\\ce{NaCl}$；甲、乙均呈碱性（注意 $\\ce{Na2CO3}$ 溶液也呈碱性）。',
      '滴加稀盐酸产生气泡的含 $\\ce{CO3^{2-}}$，故乙为 $\\ce{Na2CO3}$；通入 $\\ce{CO2}$ 变浑浊的是澄清石灰水，故甲为 $\\ce{Ca(OH)2}$。',
    ],
  },
  12: {
    section: 's-1',
    topic: '营养成分表数据读取与膳食平衡',
    difficulty: 'easy',
    prompt: '下表是某品牌牛奶和全麦面包每 $100\\text{ g}$ 的主要营养成分含量。依据表中数据判断哪一种食物更适合作为蛋白质和钙的主要来源，并说明若早餐只吃全麦面包还缺少哪类重要营养素。',
    evidence: table('每 100 g 食品营养成分对照表', ['营养素', '牛奶（每 100 g）', '全麦面包（每 100 g）'], [
      ['蛋白质', '$3.2\\text{ g}$', '$8.5\\text{ g}$'],
      ['糖类（碳水化合物）', '$4.8\\text{ g}$', '$45.0\\text{ g}$'],
      ['脂肪', '$3.6\\text{ g}$', '$3.0\\text{ g}$'],
      ['钙', '$110\\text{ mg}$', '$28\\text{ mg}$'],
      ['维生素 C', '$0\\text{ mg}$', '$0\\text{ mg}$'],
    ]),
    answer: '牛奶含钙量显著更高（$110\\text{ mg}$），全麦面包富含糖类且单位质量蛋白质也较高；只吃全麦面包缺少维生素（如维生素 C），需搭配蔬菜水果。',
    steps: [
      '对比表中数据：每 $100\\text{ g}$ 牛奶含钙 $110\\text{ mg}$ 远高于面包的 $28\\text{ mg}$，而全麦面包糖类达 $45.0\\text{ g}$、蛋白质 $8.5\\text{ g}$，两者搭配可互补供能与补钙。',
      '两种食品中维生素 C 含量均为 $0\\text{ mg}$，为保证六大营养素均衡，应搭配新鲜蔬菜或水果。',
    ],
  },
}

export function addChemistryEvidenceReview(chapters: Chapter[]) {
  for (const chapter of chapters) {
    const item = evidenceByUnit[chapter.number]
    if (!item) throw new Error('缺少化学证据推理题：' + chapter.title)
    const section = chapter.sections.find(s => s.id === item.section)
    if (!section) throw new Error('化学证据推理题小节无效：' + chapter.title + ' / ' + item.section)
    section.exercises.unshift({
      id: 'chemistry-ch-' + chapter.number + '-' + item.section + '-evidence-review',
      type: 'solution',
      difficulty: item.difficulty,
      featured: item.difficulty === 'hard',
      prompt: item.prompt,
      evidence: item.evidence,
      answer: item.answer,
      steps: item.steps,
      tags: [section.title, item.topic, '证据推理'],
    })
  }
}
