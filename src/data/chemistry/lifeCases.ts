import type { ChemistryResource } from './resourceLinks'
import type { chemistryGallery } from './gallery'

export const lifeTopics = ['餐桌','居家','环境'] as const
export type LifeTopic = typeof lifeTopics[number]

export interface ChemistryLifeCase {
  id: string
  topic: LifeTopic
  title: string
  photo: keyof typeof chemistryGallery
  scene: string
  clues: readonly [observation:string, explanation:string, application:string]
  question: string
  options: readonly [string,string,string]
  correct: 0|1|2
  answer: string
  lesson: readonly [number,number]
  resource: readonly [id:ChemistryResource, query:string, label:string]
  source?: { label:string; url:string }
}

export const chemistryLifeCases = [
  {
    id:'rice',topic:'餐桌',title:'白米饭也含糖类，为什么吃起来不那么甜？',photo:'rice',
    scene:'看一眼碗里的米饭，再想想同样是白色颗粒的白糖。两者都能为人体提供能量，入口的味道却很不一样。',
    clues:['米饭里的糖类主要是淀粉。甜味强弱只是口感线索。','把淀粉想成一长串相连的葡萄糖单元。消化时，大分子经历多步分解，最后释放可吸收的小分子。','看食品中的碳水化合物时，把淀粉、蔗糖等放在同一大类里比较。米饭的口感只能回答“甜不甜”。'],
    question:'食品吃起来不甜，就可以判断它没有糖类吗？',
    options:['可以，糖类都很甜','不可以，淀粉也属于糖类','只要看颜色，白色的才含糖类'],
    correct:1,answer:'淀粉属于糖类，常见主食含有淀粉。物质类别要看组成和结构，甜味不能排除淀粉。',
    lesson:[12,1],resource:['substances','q=淀粉','查淀粉的性质'],
  },
  {
    id:'snacks',topic:'餐桌',title:'两包零食，哪一包吃进去的钠更多？',photo:'sodium-label',
    scene:'拿起包装先找“钠”这一行，再抬头看这一列是按每 100 g 还是每份列的。接下来用模拟包装的数据计算，看看换份量会发生什么。',
    clues:['照片上的钠以毫克标示，基准是每 100 克。下面用另一份模拟零食练习，它每 100 g 含钠 360 mg。','两包零食都按每 100 g 标示，可以直接比较。算实际摄入量时，还要乘食用量占 100 g 的比例。','配料里的多种含钠物质都可能为标签上的钠贡献一部分。标签数字记的是钠元素的总量。'],
    question:'A 每 100 g 含钠 300 mg，吃 40 g。B 每 100 g 含钠 220 mg，吃 60 g。哪次摄入的钠更多？',
    options:['A，因为每 100 g 的钠更多','两次相同','B，因为实际吃了 132 mg'],
    correct:2,answer:'A 是 120 mg，B 是 132 mg。先换成实际食用量，才知道两次摄入量的大小关系。',
    lesson:[12,2],resource:['substances','q=氯化钠','查食盐的主要成分'],
  },
  {
    id:'bread',topic:'餐桌',title:'面包切开，气孔是谁留下的？',photo:'bread',
    scene:'放大面包的切面。仔细看，有些孔洞连在一起，有些只有针眼大。想想烤之前，这些孔里装着什么？',
    clues:['实拍剖面上的孔洞，以前是面团中气体占据的空间。','在酵母面团中，发酵会产生二氧化碳。面团能留住一部分气泡，烘烤后结构定形，孔洞留下来。','另一类配方利用泡打粉中的碳酸氢盐与酸性成分放气。两者都可以形成气孔，产生气体的过程有区别。'],
    question:'只看食品切面的气孔，能判断它一定用过酵母吗？',
    options:['不能，化学膨松也可能留下气孔','能，只要有孔就用了酵母','能，只要孔大小相同就用了酵母'],
    correct:0,answer:'气孔提示曾有气泡。要追踪气体来源，还需看配料和制作过程。',
    lesson:[11,1],resource:['equations','q=小苏打与乙酸','看小苏打放气方程式'],
    source:{label:'密西西比州立大学推广中心 · 酵母面包',url:'https://extension.msstate.edu/sites/default/files/publications/publications/p1577.pdf'},
  },
  {
    id:'milk',topic:'餐桌',title:'一杯牛奶里的“钙”，和金属钙一样吗？',photo:'milk',
    scene:'一杯牛奶看起来很均匀。包装里的营养表却能分别列出蛋白质、脂肪和钙，化学用不同层次的名字描述它们。',
    clues:['牛奶是混合物，含有水、蛋白质、脂肪、糖和含钙成分。','“钙”这个名称有时指元素，有时指金属单质。营养成分里说的钙，是按元素计算含量。','同一个元素的原子可以存在于不同化合物中，化合物的性质取决于它的整体组成和结构。'],
    question:'营养标签标有“钙”，最合理的解释是什么？',
    options:['含少量银白色钙金属碎屑','标签按各种含钙成分中的钙元素计量','牛奶只由钙和水组成'],
    correct:1,answer:'标签标的是钙元素的量。牛奶中钙通常以化合物及离子等形式存在。',
    lesson:[12,2],resource:['periodic','element=20','对照钙元素资料'],
  },
  {
    id:'scale',topic:'居家',title:'水壶洗干净了，白圈为什么会长回来？',photo:'scale',
    scene:'看壶底的浅色斑块和碎屑。倒进去的水原本是澄清的，使用一段时间却留下了看得见的固体。',
    clues:['白色硬斑可能是多次烧水后留下的水垢，其中可含碳酸钙。','水中部分可溶的钙、镁成分在加热等条件变化后会形成难溶固体。细小固体逐渐附着，看起来像白圈“长”了出来。','咖啡滤纸能拦住看得见的粉末，溶在水中的盐通常能跟水一起通过。要减少水垢，需要针对硬度处理。'],
    question:'水用普通滤纸过滤，之后烧开还可能出现水垢吗？',
    options:['不会，澄清就表示没有溶解物','不会，滤纸会把钙元素全部除去','会，部分溶解物仍可能通过滤纸'],
    correct:2,answer:'普通滤纸主要拦不溶物。溶在水里的成分可以穿过滤纸，受热后仍可能析出。',
    lesson:[4,2],resource:['equations','q=碳酸氢钙受热分解','看水垢形成方程式'],
    source:{label:'美国地质调查局 · 水的硬度',url:'https://www.usgs.gov/water-science-school/science/hardness-water'},
  },
  {
    id:'pan',topic:'居家',title:'为什么同一口锅要用两种材料？',photo:'pan',
    scene:'对照照片里的金属锅体和颜色不同的手柄。做饭时希望锅底升温快，却希望手握的位置晚一点变热。',
    clues:['锅体看起来有金属光泽，手握部位的表面材料不同。','选锅体常考虑导热、强度和耐腐蚀。选握持部位则常考虑隔热、耐热和承重，解决的是另外一项任务。','木材和某些耐热树脂能降低握持部位的传热。只写“耐热”还不够，要考虑热量怎样传过去。'],
    question:'为握持部位挑材料，哪组表现更符合任务？',
    options:['导热慢、工作温度下能保持形状','导热越快越好、只要足够轻','高温下易软化、导热速度不限'],
    correct:0,answer:'握持处通常要降低传热，还要在工作温度下保持强度和形状。',
    lesson:[12,3],resource:['substances','q=铝','查铝的性质与用途'],
  },
  {
    id:'bottle',topic:'居家',title:'饮料瓶底下的“1”，究竟告诉了你什么？',photo:'bottle',
    scene:'放大照片，在瓶身标记里找到数字 1 和 PET 三个字母。想一想，这个标记描述的是瓶子装过什么，还是瓶子由什么制成。',
    clues:['这一处标记写的是 PET，对应一种常见聚酯。','把 PET 想成许多相同的小片段首尾相连形成的长链。材料结构、添加成分和加工方式会影响产品性质。','处理塑料时可以先识别材质，再看当地分类要求。瓶身、瓶盖和标签还可能用不同材料。'],
    question:'看到 PET 1，能直接得出哪条结论？',
    options:['瓶子只能用一次','有这个编号的瓶子都能装沸水','这处标记指明塑料的树脂类别'],
    correct:2,answer:'PET 1 是材质标志。耐热温度要看产品说明，回收方式要看当地接收条件。',
    lesson:[12,3],resource:['substances','q=PET','查 PET 的用途'],
  },
  {
    id:'chain',topic:'居家',title:'自行车淋过雨，为什么链条有些地方更容易锈？',photo:'chain',
    scene:'看链条的接缝和齿轮附近，红褐色痕迹分布不均匀。猜一猜，哪些位置更容易长时间留住水？',
    clues:['照片显示生锈区域。要判断为何先锈这一处，还应查看积水、油膜和表面磨损。','常见铁锈蚀与氧气、水有关。少量盐可能让湿润表面的锈蚀更快。','比较防锈手段时可从接触条件入手。例如油膜减少水和空气接触金属，磨损严重的地方还需维护。'],
    question:'研究水分是否影响生锈，哪组对照最好？',
    options:['用同样铁片，保持空气条件相近，只改变是否潮湿','潮湿处放铁片，干燥处放铝片','潮湿处用带油铁片，干燥处用不带油铁片'],
    correct:0,answer:'尽量只改变水分。换金属或同时改变油膜都会让生锈原因难以区分。',
    lesson:[8,3],resource:['substances','q=氧化铁','比较氧化铁和铁锈'],
  },
  {
    id:'stove',topic:'居家',title:'灶台火焰烧掉的“燃气”，最后去了哪里？',photo:'camera-stove',
    scene:'照片里看得见火焰。天然气里的甲烷和空气中的氧气参与反应，产物却大多看不见。',
    clues:['许多家用天然气以甲烷为主要成分。照片中的火焰是正在燃烧的表现。','甲烷充分燃烧时，碳进入二氧化碳，氢进入水。生成的水在火焰附近主要以水蒸气存在。','读方程式时追踪碳、氢、氧。物质进入看不见的气体，质量依然要计入。'],
    question:'甲烷充分燃烧后，原来的碳主要到了哪里？',
    options:['进入生成的水','进入生成的二氧化碳','随火焰变成能量'],
    correct:1,answer:'甲烷充分燃烧时，碳原子进入二氧化碳。能量变化和原子的去向要分别说明。',
    lesson:[7,2],resource:['equations','q=甲烷完全燃烧','看天然气燃烧方程式'],
  },
  {
    id:'lake',topic:'环境',title:'卫星拍到湖里有片绿色，能找到它的来路吗？',photo:'lake',
    scene:'从照片里找水中的绿色带和它的边缘。它能告诉你哪里出现了藻华，至于养分从哪里来，还需要别的证据。',
    clues:['照片能记录藻华的位置和范围。肥料、污水等来源的养分需要进一步核对。','氮、磷是生长所需的养分。进入水体的养分过多，在适当条件下可促进藻类大量生长，之后还可能影响水中的氧。','可以比较降雨前后及上下游的水质，再结合土地利用和排水情况寻找来源。'],
    question:'哪项证据最有助于追踪雨后新增的养分从哪条支流进入？',
    options:['只对比水面颜色','比较各支流雨前、雨后的氮磷浓度和流量','只量一次湖中最深处的水温'],
    correct:1,answer:'同时比较时间、位置和流量，才能更好估计经各支流进入的养分变化。',
    lesson:[11,2],resource:['substances','q=硫酸铵','认识常见氮肥'],
    source:{label:'美国环境保护署 · 养分污染',url:'https://www.epa.gov/nutrientpollution/basic-information-nutrient-pollution'},
  },
{
    id:'sparkling-water',topic:'餐桌',title:'同样是二氧化碳，为什么汽水里看不见它？',photo:'carbon-dioxide',
    scene:'照片是固态二氧化碳，也叫干冰。餐桌上的汽水看起来清澈，里面也可以有二氧化碳。',
    clues:['汽水开盖后可以看到气泡聚集并上升。开盖前，许多二氧化碳已分散在水中。','温度相同且其他条件相近时，气体在较高压强下通常能溶得更多。开盖后，部分溶解的二氧化碳进入气泡。','气泡主要表示气体从液体中逸出。联系质量守恒时，可以跟踪还在杯里与已离开杯子的二氧化碳。'],
    question:'汽水开盖后冒泡，哪条解释有证据支持？',
    options:['有溶解的二氧化碳逸出','汽水中原有的水全部变成了二氧化碳','开盖前一定没有二氧化碳'],
    correct:0,answer:'压强改变后，原来溶在汽水里的二氧化碳可以逸出形成气泡。气泡出现反映气体去了哪里。',
    lesson:[6,3],resource:['substances','q=二氧化碳','查看二氧化碳的不同状态'],
    source:{label:'美国化学会 · 气体也能溶于水吗',url:'https://www.acs.org/middleschoolchemistry/lessonplans/chapter5/lesson8.html'},
  },
  {
    id:'pencil-trace',topic:'居家',title:'铅笔能留下字迹，和石墨哪种结构有关？',photo:'graphite',
    scene:'照片里的石墨有片状外观。观察铅笔的字迹，再比较粗糙纸和光滑纸上留下的痕迹。',
    clues:['常见铅笔芯含石墨和黏土。芯与纸面摩擦时，少量固体颗粒留在纸面。','石墨中的碳原子排列成层。层与层在受力时较容易相对滑动，这能解释为何少量石墨可以留在纸上。','金刚石也由碳元素组成。把两种物质的硬度和结构一起比较，更容易理解物质结构怎样影响用途。'],
    question:'石墨和金刚石都由碳元素组成，什么信息最能解释它们硬度差异？',
    options:['样品大小','原子相互连接和排列的方式','观察时给它们起的名字'],
    correct:1,answer:'石墨是层状结构，金刚石是空间网状结构。不同的结构可以带来不同的硬度和用途。',
    lesson:[6,1],resource:['substances','q=石墨','比较石墨的结构与用途'],
  },
  {
    id:'moisture-trap',topic:'居家',title:'除湿盒下层的液体是从哪里来的？',photo:'calcium-chloride',
    scene:'一些除湿盒上层放白色颗粒，使用一段时间后，下层能看到液体。照片展示常用原料之一的氯化钙固体样品。',
    clues:['产品敞口与空气接触时，上层固体渐少，下层液体渐多。可以分别记录外观与装置总质量。','某些形态的氯化钙能从空气吸收水分，吸到足够多时会溶于所吸的水，形成溶液。','同一种元素可以存在于性质差异很大的盐里。氯化钙易溶于水，水垢中常见的碳酸钙却难溶于水。'],
    question:'盒子没有漏液，里面总质量增加。最合理的解释是什么？',
    options:['白色颗粒凭空产生更多物质','塑料盒本身把固体变成气体','空气中的水分进入盒子并留在里面'],
    correct:2,answer:'称的是一个与空气有物质交换的装置。水分进入并留下时，盒内总质量可以增加。',
    lesson:[11,1],resource:['substances','q=氯化钙','查氯化钙为何能吸湿'],
  },
  {
    id:'carbon-filter',topic:'环境',title:'水的气味淡了，活性炭做了什么？',photo:'charcoal',
    scene:'照片展示粉状和颗粒状活性炭。看起来普通的颗粒，上面有许多肉眼看不见的孔隙。',
    clues:['活性炭和水接触后，某些造成气味或颜色的物质可被留在炭的表面。','孔隙多能提高可供接触的表面积。物质附着在表面称为吸附，不同物质被吸附的程度各有差别。','滤纸主要挡住悬浮颗粒，活性炭可吸附部分已溶解的物质。评估水质还需要相应指标和检测。'],
    question:'做对照时两份水外观同样清澈。哪种记录更适合评估一种指定物质是否被吸附？',
    options:['比较通过活性炭前后该物质的浓度','只看其中一杯的颜色','只称空滤杯的质量'],
    correct:0,answer:'对同一种目标物比较处理前后浓度，可以评估相应的吸附效果。外观是另一项观察指标。',
    lesson:[6,1],resource:['substances','q=活性炭','查活性炭的性质与用途'],
    source:{label:'美国环境保护署 · 颗粒活性炭与水处理',url:'https://www.epa.gov/sdwa/overview-drinking-water-treatment-technologies'},
  },
] as const satisfies readonly ChemistryLifeCase[]
