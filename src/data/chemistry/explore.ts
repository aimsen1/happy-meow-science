import type { SectionFigure } from '../../types/curriculum'
import { funExpansion, historyExpansion } from './exploreExpansion'

export interface Article {
  title: string
  year?: string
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
    description: '沿着时间线，看称量、分类、材料和药物发现如何改变科学解释。',
    articles: [
      {
        title:'拉瓦锡与定量称量',
        year:'1789 年',
        figure:{id:'physics-balance-physics',caption:'定量测量有助于核对质量在反应体系中的去向。'},
        context:{title:'称量结果怎样排除一种解释',explanation:'若金属加热后固体增重，可提出“有成分从空气进入固体”。把原先没有称入的气体也计入，在封闭体系中就能同时比较固体增量和气体减量。此时守恒成为可借助数据核验的解释。',figure:{id:'chemistry-weighing-boundary',caption:'称整套装置与只称固体是两种不同的测量，比较前要先明确边界。'}},
        paragraphs:[
          '拉瓦锡把严谨称量用于燃烧等研究，还重视反应过程中气体的参与。他在 1789 年出版的著作系统展示了这种用实验和测量组织化学知识的方式。',
          '称量思路可以迁移到今天的课堂：先确定装置、试剂和气体是否都计入，再用结果区分“物质消失”和“物质转移或反应”。',
        ],
        question:'为什么定量研究燃烧时只称剩下的固体通常不够？',
        answer:'气体既可能来自产物，也可能参与反应。只称固体便漏掉系统中的部分物质。',
        lesson:['chemistry-9a',5,1,'质量守恒定律'],
        source:{label:'科学史研究所 · 拉瓦锡',url:'https://www.sciencehistory.org/education/scientific-biographies/antoine-laurent-lavoisier/'},
      },
      historyExpansion.dalton,
      historyExpansion.avogadro,
      {
        title:'门捷列夫留下的空位',
        year:'1869 年',
        figure:{id:'chemistry-elements',caption:'现代元素周期表依据原子序数排列，可用元素格读出元素身份。'},
        context:{title:'先有预测，再等证据',explanation:'预留空位并写下对相邻性质的推断，相当于提前约定将来该查什么。若新发现元素的性质不符合预期，分类方案就需要重新检查。这与发现后才解释为什么把元素放在某处的证据强度不同。',figure:{id:'chemistry-periodic-grid',caption:'现代周期表的前三周期节选。横向读周期，纵向观察同族化学性质的联系。'}},
        paragraphs:[
          '门捷列夫在 1869 年发表第一版周期表，综合相对原子质量与化学性质组织元素，并给一些尚未发现的元素预留位置。空位把一个分类方案变成了可检验的预测。',
          '1913 年莫塞莱用 X 射线测量提供了按原子序数排列的实验证据。周期性的当代表述与核电荷数相联系。',
        ],
        question:'留空位为什么比强行塞入一个已知元素更有科学价值？',
        answer:'空位能给出待检验的位置与性质预测，后来观测可以支持或挑战分类方案。',
        lesson:['chemistry-9a',3,3,'元素与周期表'],
        source:{label:'美国国家标准与技术研究院 · 莫塞莱与周期表',url:'https://www.nist.gov/news-events/news/2024/02/henry-moseley-and-periodic-table-elements'},
      },
      {
        title:'电木与合成材料',
        year:'1907 年',
        figure:{id:'chemistry-polymer',caption:'交联结构会限制许多材料加热时的流动和重新塑形。'},
        context:{title:'把“能成型”分成加工前和固化后',explanation:'如果样品在制造阶段可被制成特定形状，而固化后反复加热也很难恢复流动，这两条记录可以同时成立。观察时加上材料所处阶段，才能把加工特点、使用表现和回收方法讲清楚。',figure:{id:'chemistry-polymer-chains',caption:'对照较能滑动的链与交联网络，理解材料为什么在受热时表现不同。'}},
        paragraphs:[
          '贝克兰在 1907 年制得后来称为电木的早期全合成塑料。它用在开关、器具外壳等场景，把绝缘、形状稳定等性质带进日常产品。',
          '材料创新要兼顾能否加工、使用时是否可靠，以及退休后如何处置。电木能在制造时成型，而固化后通常不容易再熔融塑形。',
        ],
        question:'为何注重使用时热稳定性的材料，有时不容易靠简单加热回收？',
        answer:'交联会让分子链跨链连接，限制整体流动；能耐热和能反复熔塑不必同时具备。',
        lesson:['chemistry-9b',12,3,'有机合成材料'],
        source:{label:'美国化学会 · 电木发明史',url:'https://www.acs.org/education/whatischemistry/landmarks/bakelite.html'},
      },
      {
        title:'屠呦呦团队如何找到青蒿素',
        year:'20 世纪 70 年代',
        figure:{id:'chemistry-evidence',caption:'从文献线索、对照实验到成分分离，需要多步证据。'},
        context:{title:'一次有效不等于成分已经确定',explanation:'团队需比较多份样品的结果，再追问是哪部分成分与效果有关。分离后还要继续核对活性与结构，才能把“这份混合物有效”推进为“有证据支持某个化合物起作用”。',figure:{id:'chemistry-extraction-evidence',caption:'文献线索帮助提出问题，之后需要比较样品、分离和检验。'}},
        paragraphs:[
          '屠呦呦团队从古代文献获得启发，重新考虑提取条件，比较不同样品后逐步分离出有活性的成分。进一步研究确定了青蒿素的化学身份和结构。屠呦呦于 2015 年获诺贝尔生理学或医学奖。',
          '实验中要区分混合提取物、分离出的化合物与药物制剂。植物资料可以提出假设，药物应用则需要系统检验和医学证据。',
        ],
        question:'发现某种植物提取物有效，为什么还要继续分离和测试？',
        answer:'提取物可含许多成分，需找出起作用的物质并测定它的身份、作用和适用条件。',
        lesson:['chemistry-9a',1,2,'化学实验与证据'],
        source:{label:'诺贝尔奖官网 · 屠呦呦自述',url:'https://www.nobelprize.org/prizes/medicine/2015/tu/biographical/'},
      },
      historyExpansion.fullerene,
      historyExpansion.lithium,
    ],
  },
} satisfies Record<string, Module>

export type ExploreId = keyof typeof chemistryExplore
export const chemistryExploreIndex = Object.entries(chemistryExplore) as [ExploreId, Module][]
