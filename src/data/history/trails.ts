import type { HistorySubject } from './types'

export interface HistoryTrail {
  id: string
  title: string
  question: string
  stops: readonly [storyId: string, cue: string][]
}

export const historyTrails: Record<HistorySubject, readonly HistoryTrail[]> = {
  math: [
    {id:'drawing-proof',title:'画得像，怎样证',question:'图上的相等能不能推出数学上的相等？',stops:[
      ['euclid','用半径证明等边。'],['zhao','比较两种面积算法。'],['xu','区分条件和结论。'],
    ]},
    {id:'measuring-far',title:'量不到的长度',question:'怎样用能测的量推算未知量？',stops:[
      ['bounds','用两条周长夹住圆周。'],['survey','用杆距消去山脚距离。'],['geometry','把距离关系写成方程。'],
    ]},
    {id:'patterns-to-symbols',title:'图形里的代数',question:'怎样从图形得到式子？',stops:[
      ['zhao','先写出四块面积。'],['yang','看两个相邻系数怎样合并。'],['geometry','寻找方程的几何意义。'],
    ]},
  ],
  chemistry: [
    {
      id: 'chinese-materials', title: '从器物到元素名称', question: '看颜色、查成分、读旧名，各能告诉我们什么？',
      stops: [
        ['bronze', '找到鼎上的纹饰，区分铸造工艺与合金成分。'],
        ['celadon', '把釉色与烧成气氛联系起来，追问怎样检验铁的状态。'],
        ['xushou', '对照中文旧名、符号和西名，辨认元素。'],
      ],
    },
    {
      id: 'from-mass-to-atoms',
      title: '从天平读数到原子核',
      question: '看不见的微粒，是怎样一步步被实验检验的？',
      stops: [
        ['boyle', '先分清观察到的现象和对现象的解释，留意条件能否由别人复查。'],
        ['lavoisier', '先定好称量范围，再追踪气体和固体之间的质量转移。'],
        ['dalton', '用化合物的质量比，解释为什么原子的组合会出现简单整数比。'],
        ['avogadro', '留意气体体积与分子数发生联系时，温度和压强需要满足什么条件。'],
        ['mendeleev', '先读发现之前的预测，然后比较初测和复测。'],
        ['rutherford', '把大多数粒子直行和少数粒子大幅偏转放在一起解释。'],
      ],
    },
    {
      id: 'materials-and-life',
      title: '材料怎样改变日常生活',
      question: '从铸造青铜器到给手机供电，人们怎样按用途选择材料？',
      stops: [
        ['bronze', '从外形和表面寻找工艺线索，再思考测定成分需要什么证据。'],
        ['woehler', '比较实验室制得的样品与从生物获得的样品，想想怎样确定它们是同一种物质。'],
        ['bakelite', '把材料的绝缘、耐热与成形特点对照电器的使用要求。'],
        ['hou', '跟踪生产中的不同物料，找出副产物怎样成为另一种产品。'],
        ['battery', '沿电解质和外电路分别追踪离子及电子，理解电池为什么能工作。'],
      ],
    },
    {
      id: 'unexpected-evidence',
      title: '从异常现象追到新发现',
      question: '观察结果超出预期时，怎样把一条线索变成可靠证据？',
      stops: [
        ['oxygen', '比较同一种可燃物在不同气体里的表现，分清现象和解释。'],
        ['curie', '矿石的活性超出预期后，留意团队怎样把读数与具体组分联系起来。'],
        ['tu', '区分古籍提供的研究线索、样品活性和分离出的具体成分。'],
        ['fullerene', '比较质谱提供的信息和确定分子连接方式所需的结构证据。'],
      ],
    },
    {
      id: 'from-lab', title: '从实验桌到日用品', question: '一次演示成功后，走向生产还需要哪些证据？',
      stops: [
        ['soda', '比较让气体更快进入水中与让水容纳更多气体。'],
        ['ammonia', '沿管线找压力表，再想想怎样衡量工厂的产量。'],
        ['nylon', '拉出丝以后，为判断它能否织成布设计一项测试。'],
      ],
    },
  ],
  physics: [
    {
      id: 'chinese-instruments', title: '从古籍重做观察', question: '读完一段古文，哪些现象能重现，哪些细节还得推测？',
      stops: [
        ['mozi', '用两条光线检验倒像的方向。'],
        ['zhangheng', '把古书记载的部件和复原者设计的连接方式分开。'],
        ['shenkua', '先找到文中说的针尖，再转动磁针找另一端。'],
      ],
    },
    {
      id: 'measuring-motion',
      title: '从杠杆平衡到机械能转化',
      question: '怎样把平衡、快慢和升温都变成可以比较的量？',
      stops: [
        ['archimedes', '画出力的作用线。量好力臂，再判断两个力能不能使杠杆平衡。'],
        ['incline', '沿用同一组小球位置数据，分别比较累计路程和每段路程。'],
        ['principia', '对比速度大小不变和速度方向不变分别意味着什么。'],
        ['joule', '配对砝码下降的距离与水温变化，找出计算能量需要的其他量。'],
      ],
    },
    {
      id: 'seeing-with-light',
      title: '让光带来新的观测线索',
      question: '怎样利用投影、折射或光的叠加，获得肉眼难以直接看见的信息？',
      stops: [
        ['mozi', '沿直线画出光经过小孔的路径，推断倒像的上下关系。'],
        ['galileo', '比较望远镜里木星旁亮点的位置记录，思考一次观察和多次观察各能说明什么。'],
        ['prisms', '看第二个棱镜如何检验第一棱镜分出不同颜色的解释。'],
        ['xray', '对照照片中不同材料的浅深，观察透过物体的射线留下了哪些线索。'],
        ['einstein', '分别改变光的频率和强度，观察它们影响的是电子数还是电子动能。'],
        ['ligo', '区分用于测量的激光与被探测的引力波，再试试让两站波形对齐。'],
      ],
    },
    {
      id: 'connecting-electricity-and-magnetism',
      title: '从电堆到电磁波',
      question: '电源、磁场变化和无线信号，怎样通过实验连成一条线？',
      stops: [
        ['volta', '分别想一想闭合回路后会发生什么、断开时还能测到什么。'],
        ['faraday', '把刚接通和稳定通电放在一起比较，找出让检测表偏转的条件。'],
        ['hertz', '留意实验怎样判断接收器记录的是可以传播和反射的电磁波。'],
      ],
    },
    {
      id: 'quiet-signals', title: '从细小偏差发现规律', question: '早晚、偏角和方位都在改变，选什么作比较标准？',
      stops: [
        ['roemer', '把木卫一出现的预报时刻和观测时刻相减。'],
        ['oersted', '以断电时的方向为基准，比较两次相反的电流。'],
        ['foucault', '固定地面标记，比较不同时刻的摆动方向。'],
      ],
    },
    {
      id: 'test-with-controls',
      title: '用对照检验物理猜想',
      question: '一次观测可能有好几种解释，怎样用第二组证据把它们分开？',
      stops: [
        ['torricelli', '从液柱高度读出大气压，再比较不同海拔的读数能够检验什么。'],
        ['prisms', '对照白光和选出的单色光经过棱镜后的结果，判断颜色来自哪里。'],
        ['faraday', '接通和稳定通电都有电源，比较它们的检测表读数才能判断什么在起作用。'],
        ['wu', '看实验团队怎样改变原子核的取向和温度，检查计数差是否随条件改变。'],
      ],
    },
  ],
}
