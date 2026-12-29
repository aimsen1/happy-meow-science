export interface GraphCase {
  id:string
  title:string
  math:string
  extra:string
  physics:string
  kind:string
  x:string
  y:string
  xu:string
  yu:string
  start:number
  setup:string
  value:(input:number)=>number
  question:string
  choices:string[]
  correct:number
  feedback:string[]
  reasoning:string
  mission:string
  matches:(a:number,b:number)=>boolean
  clue:string
  conclusion:string
  transfer:[prompt:string,unit:string,result:number,hint:string,reason:string,trap:number,diagnosis:string]
  calc:(input:number)=>string
}
export const graphs:GraphCase[] = [
  {
    id:'walk', title:'骑行途中停了多久', math:'19.1', extra:'3.4', physics:'1.3', kind:'分段函数',
    x:'时间', xu:'s', y:'累计路程', yu:'m', start:0,
    setup:'s＝4t（前 2 s），停车 2 s 后改以 2 m/s 前进。',
    value:t=>4*Math.min(t,2)+2*Math.max(0,t-4), calc:x=>x<=2?`4 × ${x}`:x<=4?`4 × 2 ＋ 0 × ${x-2}`:`8 ＋ 2 × ${x-4}`,
    question:'从出发到第 6 秒，平均速度是多少？',
    choices:["2 m/s","3 m/s","4 m/s"], correct:0,
    feedback:["总路程 12 m 除以 6 s。","3 m/s 只算了运动中的 4 s。","4 m/s 只描述前 2 s。"],
    mission:'框出完整的停车时段。', matches:(a,b)=>a===2&&b===4,
    clue:'水平段两端分别是停下和再次出发的时刻。', conclusion:'2 到 4 秒之间，累计路程始终为 8 m。',
    transfer:["改为停车 3 s，前后两段的速度和骑行时间均不改。全程用几秒？", "s", 7, "只改变水平段的宽度。", "2＋3＋2＝7，路程仍为 12 m。", 4, "你只加了骑行时间，还要算停车时间。"],
    reasoning:'水平段上时间在变，累计路程不变。比较两段斜线时，用路程差除以时间差。',
  },
  {
    id:'echo', title:'回声从哪面岩壁回来', math:'19.2', extra:'3.4', physics:'2.3', kind:'正比例',
    x:'往返时间', xu:'s', y:'单程距离', yu:'m', start:0,
    setup:'声源和接收器在一起，正对岩壁，声速取 340 m/s。d＝340t÷2。',
    value:t=>170*t, calc:x=>`340 × ${x} ÷ 2`,
    question:'2 秒后听见回声，岩壁有多远？',
    choices:["680 m","340 m","170 m"], correct:1,
    feedback:["680 m 是声音走过的往返总路程。","往返 680 m 对半分，得到单程 340 m。","170 m 只对应 1 秒往返。"],
    mission:'从 1 秒开始，让单程距离增加 510 m。', matches:(a,b)=>a===1&&b===4,
    clue:'声音每多用 1 秒，单程距离增加 170 m。', conclusion:'时间差 3 s，单程距离从 170 m 增加到 680 m。',
    transfer:["换到水下，声速改为 1500 m/s。0.6 s 后收到海底回波，水深多少米？", "m", 450, "把往返时间分成两半。", "1500 × 0.6 ÷ 2＝450。", 900, "这是往返路程，海底只在一半处。"],
    reasoning:'横坐标表示往返时间。直线每向右 1 s 升高 170 m，数值只有声速的一半。',
  },
  {
    id:'melt', title:'冰吸热时为什么不升温', math:'19.1', extra:'1.2', physics:'3.2', kind:'负数与平台',
    x:'加热时间', xu:'min', y:'温度', yu:'℃', start:0,
    setup:'标准大气压下纯冰的简化模型。前 2 min 从 −8 ℃ 匀速升到 0 ℃，接着 4 min 持续吸热熔化。供热功率可调。',
    value:t=>Math.min(0,4*t-8), calc:x=>x<=2?`−8 ＋ 4 × ${x}`:`熔化阶段恒温，温度`,
    question:'第 3 到第 5 分钟，冰水混合物有什么变化？',
    choices:["停止吸热","温度上升","冰的质量减少"], correct:2,
    feedback:["有热量输入，物质状态在变。","曲线保持在 0 ℃，温度没有升高。","吸收的热量用于熔化，液态水增多。"],
    mission:'找到从 −4 ℃ 升到刚好开始熔化的那一段。', matches:(a,b)=>a===1&&b===2,
    clue:'第一次达到 0 ℃ 在折点处。', conclusion:'第 1 分钟到第 2 分钟升高 4 ℃，随后开始熔化。',
    transfer:["另一份冰从 −12 ℃ 开始，每分钟升温 3 ℃，到 0 ℃ 后再用 5 min 熔化。全部熔化共需几分钟？", "min", 9, "把升温段与平台段拼接起来。", "12 ÷ 3＋5＝9。", 4, "此时刚到熔点，还要走完平台。"],
    reasoning:'看纵轴代表什么。这里水平段表示温度不变，不能由它断定内能不变。',
  },
  {
    id:'mass', title:'量杯和液体一起称', math:'19.2', extra:'8.3', physics:'6.2', kind:'一次函数',
    x:'液体体积', xu:'cm³', y:'总质量', yu:'g', start:0,
    setup:'空杯质量 12 g，液体密度 0.8 g/cm³。总质量 m＝12＋0.8V。',
    value:v=>12+.8*v, calc:x=>`12 ＋ 0.8 × ${x}`,
    question:'怎样用两点消去杯子的质量？',
    choices:["总质量除以体积","质量差除以体积差","体积差除以质量差"], correct:1,
    feedback:["总质量还包含了杯子。","同一只杯子作差时，12 g 恰好抵消。","量纲是 cm³/g，得到的是密度的倒数。"],
    mission:'选两次称量，让液体质量恰好多出 3.2 g。', matches:(a,b)=>b-a===4,
    clue:'用质量差除以密度，求要增加的体积。', conclusion:'增加了 4 cm³，杯子的质量在作差时消去了。',
    transfer:["换一只杯子。装 10 cm³ 液体时总质量为 28 g，装 25 cm³ 同种液体时为 40 g。求液体密度。", "g/cm³", 0.8, "两次总质量相减，消去杯子。", "(40－28) ÷ (25－10)＝0.8。", 1.6, "40 g 包括杯子，不能直接除以 25。"],
    reasoning:'纵截距是空杯质量。每增加 5 cm³ 液体，总质量增加 4 g。斜率反映密度。',
  },
  {
    id:'spring', title:'弹簧原长藏在哪', math:'19.2', extra:'7.2', physics:'7.2', kind:'截距与平移',
    x:'拉力', xu:'N', y:'总长', yu:'cm', start:0,
    setup:'在弹性限度内，原长 10 cm，每增加 1 N 伸长 2 cm。L＝10＋2F。',
    value:f=>10+2*f, calc:x=>`10 ＋ 2 × ${x}`,
    question:'拉力从 2 N 加到 4 N，哪个量翻倍？',
    choices:["总长","原长","伸长量"], correct:2,
    feedback:["总长从 14 cm 变为 18 cm。","原长由没有拉力时的读数确定。","伸长量从 4 cm 变为 8 cm。"],
    mission:'让 A 对应原长，B 对应伸长 6 cm。', matches:(a,b)=>a===0&&b===3,
    clue:'原长对应拉力为零，总长应比原长多 6 cm。', conclusion:'从 10 cm 到 16 cm，拉力增加了 3 N。',
    transfer:["另一根弹簧在 2 N 时长 13 cm，5 N 时长 19 cm。仍在线性弹性范围，求原长。", "cm", 9, "先算每牛伸长多少。", "(19－13) ÷ (5－2)＝2，13－2 × 2＝9。", 2, "求出了每牛伸长的厘米数，还要回到 0 N。"],
    reasoning:'总长图不过原点。把所有纵坐标减去 10，才得到伸长量与拉力的正比例图像。',
  },
  {
    id:'depth', title:'潜水时压强怎样变', math:'19.2', extra:'3.4', physics:'9.2', kind:'单位换算',
    x:'深度', xu:'m', y:'液体压强', yu:'kPa', start:0,
    setup:'静水密度取 1000 kg/m³，g 取 10 N/kg。只算水产生的压强 p＝ρgh。',
    value:h=>10*h, calc:x=>`1000 × 10 × ${x} ÷ 1000`,
    question:'从水下 2 m 潜到 5 m，水产生的压强增加多少？',
    choices:["30 kPa","50 kPa","30000 kPa"], correct:0,
    feedback:["深度差 3 m 乘每米 10 kPa。","50 kPa 是终点值，还要减去起点值。","30000 的单位是 Pa，换成 kPa 还要除以 1000。"],
    mission:'从 2 m 深处开始，找到液体压强翻倍的位置。', matches:(a,b)=>a===2&&b===4,
    clue:'水的密度固定，液体压强与深度成正比。', conclusion:'深度从 2 m 变为 4 m，液体压强从 20 kPa 变为 40 kPa。',
    transfer:["换成密度 800 kg/m³ 的油，g 仍取 10 N/kg。油下 1.5 m 处液体压强为多少千帕？", "kPa", 12, "千帕比帕大 1000 倍。", "800 × 10 × 1.5 ÷ 1000＝12。", 12000, "这是帕数，还需要换算单位。"],
    reasoning:'先看单位，再作差。水面处的液体压强取零，若要讨论绝对压强还需加水面气压。',
  },
  {
    id:'float', title:'浸没后浮力还变吗', math:'19.1', extra:'9.2', physics:'10.2', kind:'分段函数',
    x:'底面深度', xu:'cm', y:'浮力', yu:'N', start:0,
    setup:'截面积 100 cm²、高 4 cm 的实心直柱竖直压入水中，不碰底。水密度 1 g/cm³，g 取 10 N/kg。',
    value:h=>Math.min(4,h), calc:x=>`0.1 × ${Math.min(x,4)} × 10`,
    question:'底面从水下 4 cm 到 6 cm，浮力如何变化？',
    choices:["增加到 6 N","保持 4 N","变成 0 N"], correct:1,
    feedback:["排开水的体积最多只有 400 cm³。","完全浸没后排水质量为 0.4 kg，不再增加。","上下表面的压强差仍然存在。"],
    mission:'选两个不同深度，使浮力相等。', matches:(a,b)=>a>=4,
    clue:'先找柱体顶部刚好到达水面的位置。', conclusion:'两次排水体积都是 400 cm³，浮力均为 4 N。',
    transfer:["把柱体截面积改为 50 cm²，高仍为 4 cm，完全浸没。浮力有多大？", "N", 2, "先把排开水的质量换成千克。", "排水 200 cm³，质量 0.2 kg，浮力 0.2 × 10＝2。", 4, "截面积减半后，最大排水体积也减半。"],
    reasoning:'折点表示刚好完全浸没。此前每下压 1 cm 多排水 100 cm³，对应增加 1 N 浮力。',
  },
  {
    id:'work', title:'同一份功谁做得快', math:'26.2', extra:'26.1', physics:'11.2', kind:'反比例',
    x:'用时', xu:'s', y:'平均功率', yu:'W', start:1,
    setup:'机器完成 60 J 的功，只改变用时。P＝60/t，t＞0。',
    value:t=>60/t, calc:x=>`60 ÷ ${x}`,
    question:'用时缩短到原来的三分之一，功率变成几倍？',
    choices:["三分之一","九倍","三倍"], correct:2,
    feedback:["功一定时用时越少，功率越大。","这里没有平方项。","功率乘用时恒为 60 J。"],
    mission:'让 B 的用时是 A 的三倍。', matches:(a,b)=>b===3*a,
    clue:'试着从 1 s 或 2 s 开始。', conclusion:'两次矩形面积相同，B 的功率只有 A 的三分之一。',
    transfer:["另一台机器以 15 W 的恒定功率做功 120 J，需要几秒？", "s", 8, "1 W 表示每秒做功 1 J。", "120 ÷ 15＝8。", 1800, "乘法用于功率乘时间求功，这里要求时间。"],
    reasoning:'把图上点向两轴作垂线，围出的矩形面积数值恒为 60，对应做功 60 J。',
  },
  {
    id:'lever', title:'手离支点越远就越省力吗', math:'26.1', extra:'26.2', physics:'12.1', kind:'反比例',
    x:'动力臂', xu:'cm', y:'动力', yu:'N', start:1,
    setup:'保持阻力 6 N 和阻力臂 4 cm，杠杆平衡，忽略杆重。F＝24/l，l＞0。',
    value:l=>24/l, calc:x=>`6 × 4 ÷ ${x}`,
    question:'手到支点 6 cm，能直接判定动力是 4 N 吗？',
    choices:["总是可以","还要看力的方向","一定是 6 N"], correct:1,
    feedback:["只有力垂直于这段连线时，力臂才等于 6 cm。","横轴是支点到力的作用线的垂直距离。","动力与阻力相等还需两力臂相等。"],
    mission:'让动力从 12 N 变到 6 N。', matches:(a,b)=>a===2&&b===4,
    clue:'用 24 N·cm 除以各次的动力。', conclusion:'动力减半，动力臂从 2 cm 加倍到 4 cm。',
    transfer:["阻力增至 9 N，阻力臂为 4 cm，动力最大 6 N。要平衡，动力臂最少多少厘米？", "cm", 6, "动力越大，需要的动力臂越短。", "9 × 4 ÷ 6＝6。", 4, "阻力大于可用动力，两力臂不能相等。"],
    reasoning:'两个力臂都用厘米，力与力臂的乘积为 24 N·cm。横轴不包含零。',
  },
  {
    id:'heat', title:'给水加热要吸多少热', math:'19.2', extra:'3.4', physics:'13.3', kind:'正比例',
    x:'升高温度', xu:'℃', y:'吸热量', yu:'kJ', start:0,
    setup:'0.5 kg 水不发生物态变化，比热容取 4.2 kJ/(kg·℃)。Q＝cmΔt。',
    value:t=>2.1*t, calc:x=>`4.2 × 0.5 × ${x}`,
    question:'水温从 20 ℃ 到 24 ℃，代入公式的温差是多少？',
    choices:["4 ℃","24 ℃","44 ℃"], correct:0,
    feedback:["末温减初温得到 4 ℃。","末温不能代替温度变化量。","两次温度求和没有得到温差。"],
    mission:'从温升 1 ℃ 开始，让吸热量多出 8.4 kJ。', matches:(a,b)=>a===1&&b===5,
    clue:'每升高 1 ℃ 需吸热 2.1 kJ。', conclusion:'多升高 4 ℃，吸热量从 2.1 kJ 增到 10.5 kJ。',
    transfer:["同种水增加到 2 kg，升温 5 ℃，吸收多少千焦热量？", "kJ", 42, "比热容乘质量再乘温升。", "4.2 × 2 × 5＝42。", 21, "这是 1 kg 水的吸热量。"],
    reasoning:'单位温升需要 2.1 kJ。换成等质量的其他物质，直线的倾斜程度可能改变。',
  },
  {
    id:'ohm', title:'换电阻时谁保持不变', math:'26.2', extra:'26.1', physics:'17.1', kind:'控制变量',
    x:'电阻', xu:'Ω', y:'电流', yu:'A', start:1,
    setup:'理想模型中电阻两端始终为 3 V，忽略温度影响。I＝3/R，R＞0。仅作模拟。',
    value:r=>3/r, calc:x=>`3 ÷ ${x}`,
    question:'把电阻加倍，电流减半需要什么前提？',
    choices:["电流恒定","电功率恒定","电阻两端电压恒定"], correct:2,
    feedback:["电流不变与减半矛盾。","若功率不变，I²R 恒定，电流并不减半。","任意一点的电流与电阻相乘都得到 3 V。"],
    mission:'让电流从 1.5 A 减小到 0.5 A。', matches:(a,b)=>a===2&&b===6,
    clue:'电阻等于电压除以电流。', conclusion:'电阻从 2 Ω 增至 6 Ω，电流变为原来的三分之一。',
    transfer:["将定值电阻两端电压改成 6 V，电流为 0.3 A。电阻是多少欧姆？", "Ω", 20, "由 I＝U/R 移项求 R。", "6 ÷ 0.3＝20。", 10, "10 Ω 是按原图 3 V 算的。"],
    reasoning:'换电阻时需控制被测电阻两端电压。不能把电源电压不变直接当成局部电压不变。',
  },
  {
    id:'power', title:'电压加倍功率翻几倍', math:'22.1', extra:'22.3', physics:'18.2', kind:'二次函数',
    x:'电压', xu:'V', y:'电功率', yu:'W', start:0,
    setup:'电阻恒为 4 Ω，仅作理想模拟。由 P＝UI 和 I＝U/R 得 P＝U²/4。',
    value:u=>u*u/4, calc:x=>`${x}² ÷ 4`,
    question:'电压从 2 V 增至 6 V，功率变为原来的几倍？',
    choices:["九倍","三倍","六倍"], correct:0,
    feedback:["电压变为 3 倍，功率变为 3² 倍。","电流也随电压变为 3 倍。","代入两次电压，得到 1 W 和 9 W。"],
    mission:'选择两个非零电压，使 B 的功率为 A 的 4 倍。', matches:(a,b)=>a>0&&b===2*a,
    clue:'电压的倍数需要先平方才是功率的倍数。', conclusion:'电阻不变，电压加倍，电流也加倍，功率变成 4 倍。',
    transfer:["保持 4 Ω 电阻不变，要使功率为 16 W，所需正电压是多少伏？", "V", 8, "先求电压的平方，再取正平方根。", "U²＝16 × 4＝64，U＝8 V。", 64, "这是电压的平方，别忘了开方。"],
    reasoning:'相等的电压增量带来越来越大的功率增量。这里只取非负电压，灯丝变温时不宜照搬。',
  },
]
export const graphPath=(id:string)=>'/graphs/'+id
export const ticks=(g:GraphCase)=>Array.from({length:7-g.start},(_,i)=>g.start+i)
export const rounded=(n:number)=>Number(n.toFixed(2))
