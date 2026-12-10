import type { Article } from './explore'

export const funExpansion: Article[] = [
  {
    title: '同样冷下来，哪杯会析出更多晶体？',
    figure: { id: 'chemistry-solubility-plot', caption: '对比两条曲线随温度改变的幅度。相同温差对应的溶解度变化可以不同。' },
    context: {
      title: '用同一水量做对照',
      explanation: '在虚拟实验中分别选择硝酸钾与氯化钠。模型每轮都用 100 g 水。把温度设为 60 ℃，加入足量溶质，再降到 20 ℃，观察两次已溶质量。若高温时杯底已有固体，用已溶量的减少值求新析出的质量。',
      figure: { id: 'chemistry-solubility-read', caption: '从曲线读的是每 100 g 水的饱和上限。若水量减半，能溶的质量也要减半。' },
    },
    paragraphs: [
      '从热水中析晶时，先看水量是否有变化。只降温、没有水损失的教学模型中，能够析出的固体来自原已溶量与低温上限之间的差。',
      '硝酸钾的溶解度随温度变化较明显，氯化钠变化较小。同样降温时，要比较溶解度的变化量，还要说明开始是否饱和。',
    ],
    question: '两杯溶液都降到 20 ℃，一杯析出了晶体，另一杯没有。只凭这条观察能认出两种溶质吗？',
    answer: '还需看两杯原来的浓度、温度和水量。开始较稀的那杯即使降温，也可能尚未达到饱和。',
    lesson: ['chemistry-9b', 9, 2, '回到溶解度课时'],
    experiment: 'solubility-lab',
  },
  {
    title: '把 pH 曲线倒过来看',
    figure: { id: 'chemistry-ph-plot', caption: '这是向碱溶液中加入酸的一种示意。横轴首先要看加入的是哪一种溶液。' },
    context: {
      title: '越过中性点以后谁过量',
      explanation: '在模拟台记录向碱溶液加酸时的起始 pH、接近中性的读数和越过中性后的变化。再做纸上预测：若从盐酸开始并逐步加碱，这三个位置的酸碱性分别会是什么？',
      figure: { id: 'chemistry-neutralization-particles', caption: '氢离子和氢氧根离子结合成水，钠离子和氯离子仍在液相。' },
    },
    paragraphs: [
      '只看到 pH 变化时，先用横轴辨认操作条件。向酸中加碱与向碱中加酸都会发生中和，但它们的起始状态不同。',
      '在室温的盐酸和氢氧化钠模型中，接近 pH 7 时可讨论恰好反应。继续加入同一种溶液，过量的一方将改变最终酸碱性。',
    ],
    question: '初始是盐酸，加少量碱后 pH 从 2 升到 4。发生了什么，最后呈什么性？',
    answer: '一部分氢离子与氢氧根离子结合成水。pH 仍小于 7，说明溶液仍呈酸性。',
    lesson: ['chemistry-9b', 10, 2, '回到中和反应课时'],
    experiment: 'neutralization-lab',
  },
  {
    title: '同样有十个电子，还是同一种元素吗？',
    figure: { id: 'chemistry-ion-bookkeeping', caption: '钠原子的电子数减少 1 成为钠离子，原子核中的质子数保持。' },
    context: {
      title: '分别数核内与核外',
      explanation: '先在原子模型里比较钠（11 号）和氖（10 号）的排布，再播放钠与氯的电子转移动画。记录在钠失去一个电子前后，核电荷数和核外电子总数分别怎样变。',
      figure: { id: 'chemistry-ion-transfer', caption: '电子转移可改变粒子的净电荷。钠与氯两种元素的身份仍由各自质子数决定。' },
    },
    paragraphs: [
      '带电粒子和中性原子可以拥有同样的核外电子数。例如钠离子和氖原子各有 10 个电子。一个带正电，另一个呈电中性。',
      '数元素身份要追踪质子。式子右上角的电荷可以从质子数和电子数之差求出。',
    ],
    question: '甲粒子有 12 个质子、10 个电子，乙有 10 个质子、10 个电子。谁带电，为什么它们属于不同元素？',
    answer: '甲带两个单位正电，乙中性。甲、乙的质子数不同，元素身份分别是镁和氖。',
    lesson: ['chemistry-9a', 3, 2, '回到原子的结构课时'],
    experiment: 'atom',
  },
  {
    title: '气体收集方式怎样选',
    figure: { id: 'chemistry-gas-collection', caption: '常见的排水和排空气方法，分别要求检查气体与水的关系、气体与空气的密度差。' },
    context: {
      title: '先给出理由再检查结果',
      explanation: '在虚拟装置台中比较氧气和二氧化碳的收集选项。先写下每种气体的溶水情况与相对空气的密度，再用模拟反馈检查收集方式和结论是否匹配。',
      figure: { id: 'chemistry-co2-water', caption: '二氧化碳可进入水中，一部分会与水形成碳酸。' },
    },
    paragraphs: [
      '判断能否用排水法时，要看目标气体能否在接触水的过程里保持足够多。易溶于水或明显与水反应的气体通常需要换办法。',
      '采用排空气方案时，另外要比较目标气体与空气的密度。观察气泡只说明有气体进入装置，气体身份还需要别的证据。',
    ],
    question: '甲不易溶于水，乙能溶于水并与水发生反应。对于常见收集条件，哪种气体更适合先考虑排水法？',
    answer: '若甲也不与水反应，可先考虑排水法。乙与水接触会造成目标气体损失，应再比较其密度等性质选择方式。',
    lesson: ['chemistry-9a', 2, 3, '回到制取氧气课时'],
    experiment: 'gas-prep-lab',
  },
]

export const historyExpansion = {
  dalton: {
    title: '道尔顿怎样用质量比想象原子',
    year: '1808 年',
    figure: { id: 'chemistry-carbon-molecules', caption: '现代示意对比 CO 和 CO₂。同样多的碳，对应的氧原子数不同。' },
    context: {
      title: '从整数比提出可核对的解释',
      explanation: '用现代模型解释，两份含有等质量碳的 CO 与 CO₂ 中，结合的氧质量比为 1∶2。固定的比例能帮助提出可在不同样品中反复检验的解释。',
      figure: { id: 'chemistry-formula-symbols', caption: '化学式把物质的组成写成符号和数字，下标用于区分不同的粒子构成。' },
    },
    paragraphs: [
      '道尔顿在 1808 年出版的著作中整理了早期原子论。他提出化合物中不同元素的原子可以按简单整数比结合，从粒子的角度解释组成规律。',
      '早期原子模型要靠当时的证据支撑，也会随新证据修正。比如道尔顿当时对水的组成写法与现在不同。',
    ],
    question: '某条质量比符合一个模型，能从这一条记录就确定所有物质的分子式吗？',
    answer: '需要用更多样品和其他性质检验。质量比可以约束组成，完整分子式还需要相对分子质量等证据。',
    lesson: ['chemistry-9a', 3, 1, '联系分子和原子的概念'],
    source: { label: '科学史研究所馆藏 · 道尔顿著作', url: 'https://digital.sciencehistory.org/works/ff365590j' },
  },
  avogadro: {
    title: '阿伏加德罗为什么要强调相同温度和压强',
    year: '1811 年',
    figure: { id: 'chemistry-explore-equal-volumes', caption: '在相同温度、相同压强的理想气体模型中，两盒体积相同，分子数相同。' },
    context: {
      title: '从气体体积读粒子数量关系',
      explanation: '在电解水的课堂模型里，比较氢气和氧气的体积，需要先确保两份气体处于相同温度和压强。理想情况下体积比约为 2∶1，可联系分子数比例。',
      figure: { id: 'chemistry-reaction-particles', caption: '微观示意用不同分子组合说明氢、氧原子保持种类和数目。' },
    },
    paragraphs: [
      '1811 年，阿伏加德罗提出，同温同压的等体积气体含有相同数目的分子。这一假说提供了从可测体积推断分子数量关系的办法。',
      '同一份气体可以因温度和压强不同占据不同体积。比较两份气体时，要在可比条件下用体积推断。',
    ],
    question: '同温同压下，等体积的氢气和氧气分子数相同，它们的质量也一定相同吗？',
    answer: '质量还取决于每个分子的质量。氢分子和氧分子的质量不同，等体积样品的质量也不同。',
    lesson: ['chemistry-9a', 4, 3, '联系电解水中气体体积'],
    source: { label: '科学史研究所 · 阿伏加德罗的假说', url: 'https://www.sciencehistory.org/education/scientific-biographies/amedeo-avogadro/' },
  },
  fullerene: {
    title: '足球形的碳分子是怎样被认出来的',
    year: '1985 年',
    figure: { id: 'chemistry-carbon-structures', caption: '金刚石的空间网状模型、石墨的层状模型与 C₆₀ 的封闭结构模型。' },
    context: {
      title: '元素相同，结构还有哪些可能',
      explanation: '研究中的质量信号提示某些碳团簇特别稳定。研究人员提出封闭笼状结构来解释性质。区分颗粒大小、原子数目和排列，还需要更多实验支持。',
      figure: { id: 'chemistry-evidence', caption: '提出一种结构解释之后，要用后续的测量继续检验。' },
    },
    paragraphs: [
      '1985 年，一项研究发现了含 60 个碳原子的稳定分子。它后来被称为 C₆₀，是一种富勒烯。常见的结构图把它画成近似足球的封闭笼状。',
      '碳元素能构成金刚石、石墨和富勒烯等不同物质。这一发现把物质的组成和原子排列之间的关系表现得更直观。',
    ],
    question: 'C₆₀ 和石墨都只含碳元素，它们属于同一种单质吗？',
    answer: '它们是不同的碳单质。C₆₀ 由独立的笼状分子构成，石墨中的碳原子成层排列。',
    lesson: ['chemistry-9a', 6, 1, '联系碳的不同单质'],
    source: { label: '诺贝尔奖官网 · 克罗托回顾 C₆₀ 的发现', url: 'https://www.nobelprize.org/uploads/2018/06/kroto-lecture.pdf' },
  },
  lithium: {
    title: '可充电电池里的锂离子走哪条路',
    year: '1991 年',
    figure: { id: 'chemistry-explore-battery-paths', caption: '放电时，锂离子经电池内部由负极一侧移向正极一侧，电子走外部电路。' },
    context: {
      title: '把两条路径分开画',
      explanation: '在电池的简化图上分别沿电解质与外电路画箭头。两种带电粒子的路径共同维持电池工作，充电时在外部电源作用下，锂离子的迁移方向与放电相反。',
      figure: { id: 'chemistry-formula-symbols', caption: '离子符号右上角的电荷表示整个粒子的净电荷。锂离子记为 Li⁺。' },
    },
    paragraphs: [
      '1991 年，锂离子电池进入商业市场。早期研究者分别改进电极材料和电池设计，使可充电设备获得较高的储能能力。相关研究在 2019 年获诺贝尔化学奖。',
      '常见锂离子电池通过锂离子在两极材料间往返实现充放电。用粒子和能量两条线索，可以分别追踪这一系统中的变化。',
    ],
    question: '电池工作时，锂离子需要穿过外边的金属导线才能到另一极吗？',
    answer: '在这个模型中，锂离子经电池内部的电解质移动，外部金属导线中的电流由电子运动形成。',
    lesson: ['chemistry-9a', 3, 2, '联系原子与离子'],
    source: { label: '诺贝尔奖官网 · 2019 年锂离子电池获奖资料', url: 'https://www.nobelprize.org/prizes/chemistry/2019/press-release/' },
  },
} satisfies Record<string, Article>
