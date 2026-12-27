import type { HistoryInquiry } from './inquiryTypes'
import { mathHistory } from './math'

export const mathInquiries = {
  euclid: {
    title:'找等量与改条件',introduction:'先读表中的教学示例，再用自己的计算检查结论。',
    source:mathHistory.events.find(item=>item.id==='euclid')!.source,
    tasks:[
      {
        id:'observe',label:'找等量',
        observation:{kind:'table',caption:'教学示例 · 非原件实测',headers:['条件','信息'],rows:[["线段 AB","5"],["圆 A 半径","5"],["圆 B 半径","5"]]},
        prompt:'交点 C 满足什么？',choices:["AC＝BC＝5","AC＝10","只有 AB 可以确定"],answer:0,
        feedback:["两条半径都为 5。","10 是直径。","交点同时在两个圆上。"],
      },
      {
        id:'verify',label:'改条件',
        observation:{kind:'table',caption:'教学示例 · 非原件实测',headers:['条件','信息'],rows:[["线段 AB","5"],["圆 A 半径","5"],["圆 B 半径","5"]]},
        prompt:'若两圆半径都改成 4，能推出什么？',choices:["三边都等于 4","AC＝BC＝4","无法相交"],answer:1,
        feedback:["AB 仍为 5。","圆半径相同保证两腰相等。","两半径之和大于 5 且差为 0。"],
      },
    ],
  },
  bounds: {
    title:'比较范围与辨认精度',introduction:'先读表中的教学示例，再用自己的计算检查结论。',
    source:mathHistory.events.find(item=>item.id==='bounds')!.source,
    tasks:[
      {
        id:'observe',label:'比较范围',
        observation:{kind:'table',caption:'教学重算 · 周长与直径之比的外扩近似区间',headers:['条件','信息'],rows:[["正六边形","3.000 至 3.465"],["正十二边形","3.105 至 3.216"],["正二十四边形","3.132 至 3.160"]]},
        prompt:'哪一组给出的范围最窄？',choices:["六边形","十二边形","二十四边形"],answer:2,
        feedback:["区间宽 0.465。","宽 0.111 还可缩小。","上下限差仅 0.028。"],
      },
      {
        id:'verify',label:'辨认精度',
        observation:{kind:'table',caption:'教学重算 · 周长与直径之比的外扩近似区间',headers:['条件','信息'],rows:[["正六边形","3.000 至 3.465"],["正十二边形","3.105 至 3.216"],["正二十四边形","3.132 至 3.160"]]},
        prompt:'这些区间能证明圆周率恰为 3.14 吗？',choices:["能，取中间数","不能，区间中还有其他值","能，边数足够多"],answer:1,
        feedback:["中点只是估计。","区间约束范围而不能指定唯一值。","有限次逼近仍有误差。"],
      },
    ],
  },
  zhao: {
    title:'算拼块与补空隙',introduction:'先读表中的教学示例，再用自己的计算检查结论。',
    source:mathHistory.events.find(item=>item.id==='zhao')!.source,
    tasks:[
      {
        id:'observe',label:'算拼块',
        observation:{kind:'table',caption:'教学示例 · 非原件实测',headers:['条件','信息'],rows:[["短边","3"],["长边","4"],["全等三角形","4 块"]]},
        prompt:'四块直角三角形的总面积是多少？',choices:["12","24","48"],answer:1,
        feedback:["12 是两块的面积。","每块 3×4÷2＝6。","漏除了 2。"],
      },
      {
        id:'verify',label:'补空隙',
        observation:{kind:'table',caption:'教学示例 · 非原件实测',headers:['条件','信息'],rows:[["短边","3"],["长边","4"],["全等三角形","4 块"]]},
        prompt:'加上中央空隙后，外框正方形面积是多少？',choices:["25","24","49"],answer:0,
        feedback:["空隙面积为 (4－3)²＝1。","还缺中心小正方形。","7 并非弦图外框边长。"],
      },
    ],
  },
  survey: {
    title:'比较相似比与回到实际',introduction:'先读表中的教学示例，再用自己的计算检查结论。',
    source:mathHistory.events.find(item=>item.id==='survey')!.source,
    tasks:[
      {
        id:'observe',label:'比较相似比',
        observation:{kind:'table',caption:'教学示例 · 非原件实测',headers:['条件','信息'],rows:[["测杆高度","2 m"],["两杆间距","10 m"],["两次后退距离","3 m 与 5 m"]]},
        prompt:'山顶高出杆顶 h 米，两段水平距离的差是多少米？',choices:["8h/2","2h/2","2h"],answer:1,
        feedback:["应取两段距离的差。","相似给出 (5－3)h/2。","还要除以杆高。"],
      },
      {
        id:'verify',label:'回到实际',
        observation:{kind:'table',caption:'教学示例 · 非原件实测',headers:['条件','信息'],rows:[["测杆高度","2 m"],["两杆间距","10 m"],["两次后退距离","3 m 与 5 m"]]},
        prompt:'已知高出杆顶 10 m，山高是多少？',choices:["8 m","10 m","12 m"],answer:2,
        feedback:["山顶比杆顶高，应加。","这里的 10 m 是高度差。","再加杆高 2 m。"],
      },
    ],
  },
  yang: {
    title:'相邻求和与判断依据',introduction:'先读表中的教学示例，再用自己的计算检查结论。',
    source:mathHistory.events.find(item=>item.id==='yang')!.source,
    tasks:[
      {
        id:'observe',label:'相邻求和',
        observation:{kind:'table',caption:'教学示例 · 非原件实测',headers:['条件','信息'],rows:[["上一行左邻","15"],["上一行右邻","20"],["对称位置","35"]]},
        prompt:'按递推规则应填什么？',choices:["5","34","35"],answer:2,
        feedback:["差值不符合相加规则。","用 15 加 20 再验。","与另一侧的 35 也吻合。"],
      },
      {
        id:'verify',label:'判断依据',
        observation:{kind:'table',caption:'教学示例 · 非原件实测',headers:['条件','信息'],rows:[["上一行左邻","15"],["上一行右邻","20"],["对称位置","35"]]},
        prompt:'若扫描图上看起来是 34，怎样表述最严谨？',choices:["规则给 35，字形和版本待核","原作者一定写错","计算应服从扫描字形"],answer:0,
        feedback:["数学核验与版本核验分开。","不能判定哪一环节造成差异。","递推还可由代数独立验证。"],
      },
    ],
  },
  xu: {
    title:'检查方向与反例',introduction:'先读表中的教学示例，再用自己的计算检查结论。',
    source:mathHistory.events.find(item=>item.id==='xu')!.source,
    tasks:[
      {
        id:'observe',label:'检查方向',
        observation:{kind:'table',caption:'教学示例 · 非原件实测',headers:['条件','信息'],rows:[["甲","正方形"],["乙","长宽分别为 4 和 2 的矩形"],["丙","正三角形"]]},
        prompt:'哪一项能反驳所有矩形都是正方形？',choices:["甲","乙","丙"],answer:1,
        feedback:["甲满足两种定义。","乙是矩形且邻边不相等。","丙不满足矩形这个前提。"],
      },
      {
        id:'verify',label:'反例',
        observation:{kind:'table',caption:'教学示例 · 非原件实测',headers:['条件','信息'],rows:[["甲","正方形"],["乙","长宽分别为 4 和 2 的矩形"],["丙","正三角形"]]},
        prompt:'反驳一个全称判断需要多少个确切反例？',choices:["一个即可","至少两个","只能逐个查完"],answer:0,
        feedback:["一个满足条件但不满足结论的对象就足够。","再找一个有助理解但非必要。","逐一穷尽不是反驳所必需的。"],
      },
    ],
  },
  geometry: {
    title:'读变化率与检验方程',introduction:'先读表中的教学示例，再用自己的计算检查结论。',
    source:mathHistory.events.find(item=>item.id==='geometry')!.source,
    tasks:[
      {
        id:'observe',label:'读变化率',
        observation:{kind:'table',caption:'教学示例 · 非原件实测',headers:['条件','信息'],rows:[["横坐标 0","纵坐标 6"],["横坐标 1","纵坐标 4"],["横坐标 3","纵坐标 0"]]},
        prompt:'直线的斜率是多少？',choices:["－4","2","－2"],answer:2,
        feedback:["从第二点到第三点横坐标也变了 2。","纵坐标在下降。","每向右一格下降两格。"],
      },
      {
        id:'verify',label:'检验方程',
        observation:{kind:'table',caption:'教学示例 · 非原件实测',headers:['条件','信息'],rows:[["横坐标 0","纵坐标 6"],["横坐标 1","纵坐标 4"],["横坐标 3","纵坐标 0"]]},
        prompt:'下面哪个点在 2x＋y＝6 上？',choices:["(2，2)","(1，5)","(3，6)"],answer:0,
        feedback:["4＋2＝6。","代入得到 7。","代入得到 12。"],
      },
    ],
  },
} satisfies Record<string,HistoryInquiry>
