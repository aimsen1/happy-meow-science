import type { SectionFigure } from '../../types/curriculum'
import { funExpansion } from './exploreExpansion'

export interface Article {
  title: string
  figure: SectionFigure
  context: { title: string; explanation: string; figure: SectionFigure }
  paragraphs: string[]
  question: string
  answer: string
  lesson: [book: 'chemistry-9a' | 'chemistry-9b', chapter: number, section: number, label: string]
  experiment?: 'indicator-lab' | 'chromatography-lab' | 'dilution-lab' | 'conservation'
    | 'solubility-lab' | 'neutralization-lab' | 'atom' | 'gas-prep-lab'
  source?: { label: string; url: string }
}

interface Module {
  title: string
  description: string
  articles: Article[]
}

export const chemistryExplore = {
  life: {
    title: '化学与生活',
    description: '从餐桌、家用品和环境的实拍照片里找线索，猜一猜，再用化学解释。',
    articles: [],
  },
  fun: {
    title: '趣味化学',
    description: '先猜结果，再动手调整虚拟实验或检查数据。',
    articles: [
      {
        title:'变色的紫甘蓝',
        figure:{id:'chemistry-indicator',caption:'石蕊和紫甘蓝汁的颜色刻度各不相同。'},
        context:{title:'用相同条件做参照',explanation:'在模拟台先选清水作参照，记下颜色，再选食醋和小苏打水，比较变化方向。若比较真实样品，要考虑样品本身的颜色，并保持指示剂用量、光线和观测时间可比。',figure:{id:'chemistry-ph-scale',caption:'pH 数值描述酸碱程度。颜色需按所用的指示剂或试纸读取。'}},
        paragraphs:[
          '紫甘蓝中的花青素在不同酸碱环境下会以不同形式存在，导致颜色变化。模拟台使用教材层面的近似颜色，真实色泽还受浓度和配制条件影响。',
          '先把清水的颜色作为参考，再比较醋、清水和小苏打水。颜色可用于粗略判断酸碱性，同类样品颜色接近时仍可能有不同的 pH。',
        ],
        question:'两杯样品都让紫甘蓝汁变成粉红色，可以据此确定它们是同一种液体吗？',
        answer:'不能。许多酸性样品都可呈近似颜色，还需其他证据辨认组成。',
        lesson:['chemistry-9b',10,4,'溶液酸碱性的检验'],
        experiment:'indicator-lab',
        source:{label:'美国化学会 · 紫甘蓝指示剂',url:'https://www.acs.org/education/activities/red-cabbage-indicator.html'},
      },
      {
        title:'一笔黑色里藏着几种颜色？',
        figure:{id:'chemistry-evidence',caption:'同纸、同水、同记录时刻，色带才可比较。'},
        context:{title:'不只数色带，也比位置',explanation:'如果两条墨水都分出红、蓝两色，仍应分别比较红带和蓝带离起点的距离。等量、同纸、同溶剂条件下，带的位置不同提供了可区分两份墨水的新证据。',figure:{id:'chemistry-chromatogram',caption:'甲和乙色带数一样，但蓝色带离起点的距离不同。'}},
        paragraphs:[
          '水在纸上逐渐上移，带着可溶染料前进。染料和纸、水间的相互作用不同，使各色带迁移的距离不同。外观看起来一样的墨迹，也可能显出不同条带。',
          '判断未知墨水时，将其与已知样品在同一张纸上比较。色带的位置和组合越相似越值得进一步核对，一次色谱仍不能证明两样品的所有成分相同。',
        ],
        question:'如果黑色只分出一条带，能确认它只有一种染料吗？',
        answer:'不能。有些成分可能未被该溶剂带动，或几种成分在该条件下迁移距离很接近。',
        lesson:['chemistry-9a',1,2,'化学探究的证据'],
        experiment:'chromatography-lab',
        source:{label:'美国化学会 · 神秘彩笔',url:'https://www.acs.org/education/activities/mystery-markers.html'},
      },
      {
        title:'把一杯盐水“调淡”',
        figure:{id:'chemistry-concentration',caption:'加水前后溶质质量相同，溶液总质量增加。'},
        context:{title:'让两杯同浓度',explanation:'A 杯有 6 g 盐，B 杯有 9 g 盐，若要都调成 10%，两杯总量应分别为 60 g 和 90 g。浓度相同表示盐与总质量的比相同，盐的克数和水的克数仍可以不同。',figure:{id:'chemistry-concentration-cups',caption:'盐量与整杯量应从同一杯取数，计算所得比值才表示浓度。'}},
        paragraphs:[
          '假设杯中只有盐水且没有泼洒或析晶，加入纯水后盐的质量保持不变。相同总质量里分到的盐变少，溶质质量分数下降。',
          '做完一次模拟，再尝试把两个初始不同的样品调到同浓度。思考两个杯子最后是否也需要同样多的盐和水。',
        ],
        question:'40 g 的 20% 盐水加 40 g 水，稀释后质量分数是多少？',
        answer:'10%。盐质量 8 g，溶液变成 80 g。',
        lesson:['chemistry-9b',9,3,'溶液的浓度'],
        experiment:'dilution-lab',
      },
      {
        title:'称重侦探：跑出容器的物质去哪了？',
        figure:{id:'chemistry-conservation',caption:'模型中同一种原子始终保持总数。'},
        context:{title:'解释秤上的 −3 g',explanation:'设体系有 2 g 物质从外界加入，有 5 g 气体跑出秤盘范围，示数会净减 3 g。如果只看到终值少了 3 g，不能仅凭这条记录断定逸出的气体就是 3 g。',figure:{id:'chemistry-weighing-boundary',caption:'虚线表示系统边界。开口容器与封闭容器需要记录不同的物质去向。'}},
        paragraphs:[
          '想象同一种反应有两份课堂数据。一份称量密闭容器，示数保持；另一份称敞口容器，气体离开后示数减少。两份记录量到的是不同边界内的质量。',
          '先画一条圈表示秤所包含的范围，再把出入的物质标为箭头。若用“密闭前后质量相同”作证据，也应留意仪器精度和是否真正密闭。',
        ],
        question:'敞口反应中若有来自空气的物质参与并留在容器里，读数一定会减小吗？',
        answer:'不一定。气体离开可减重，外界物质进入并留下可增重，应看两者合计。',
        lesson:['chemistry-9a',5,1,'质量守恒定律'],
        experiment:'conservation',
      },
      ...funExpansion,
    ],
  },
  history: {
    title: '化学科学史',
    description: '从青铜到锂电池，读实验原件、历史照片与材料实物。',
    articles: [],
  },
} satisfies Record<string, Module>

export type ExploreId = keyof typeof chemistryExplore
export const chemistryExploreIndex = Object.entries(chemistryExplore) as [ExploreId, Module][]
