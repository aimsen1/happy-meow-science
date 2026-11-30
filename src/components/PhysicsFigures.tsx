import type { ReactNode } from 'react'

export const text = (x: number, y: number, value: string) => <text x={x} y={y}>{value}</text>
export const line = (d: string, className?: string) => <path d={d} className={className}/>
export const box = (x: number, y: number, width: number, height: number, className = 'fig-fill') =>
  <rect x={x} y={y} width={width} height={height} rx="2" className={className}/>
export const point = (x: number, y: number, radius = 3) => <circle cx={x} cy={y} r={radius} className="fig-dot"/>
export const ring = (x: number, y: number, r: number) => <circle cx={x} cy={y} r={r} className="fig-fill"/>

export function arrow(x1: number, y1: number, x2: number, y2: number, tone = 'fig-accent') {
  const angle = Math.atan2(y2 - y1, x2 - x1)
  const x = x2 - 8 * Math.cos(angle)
  const y = y2 - 8 * Math.sin(angle)
  const dx = 4 * Math.sin(angle)
  const dy = 4 * Math.cos(angle)
  return line('M'+x1+' '+y1+'L'+x2+' '+y2+'M'+(x-dx)+' '+(y+dy)+'L'+x2+' '+y2+' '+(x+dx)+' '+(y-dy), tone)
}
export function flow(labels: string[], y = 78) {
  const span = 348 / labels.length
  return labels.map((label, i) => {
    const x = 18 + i * span
    return <g key={label}>{box(x, y, span-19, 35, i===0?'fig-shade':'fig-fill')}
      {text(x+(span-19)/2, y+22, label)}{i<labels.length-1 && arrow(x+span-19,y+17,x+span,y+17)}</g>
  })
}
export function wave(x: number, y: number, width: number, amplitude: number, cycles: number) {
  const points = Array.from({length:121}, (_,i) => (x+width*i/120)+','+(y-amplitude*Math.sin(2*Math.PI*cycles*i/120)))
  return <polyline points={points.join(' ')} className="fig-accent"/>
}
const graph = (vertical: string, horizontal: string) => <>
  {arrow(55,143,55,24)}{arrow(55,143,348,143)}{text(63,19,vertical)}{text(309,167,horizontal)}
</>
export const lamp = (x: number,y: number) => <g>{ring(x,y,13)}{line('M'+(x-8)+' '+(y-8)+'l16 16m0-16l-16 16')}</g>
export const meter = (x: number,y: number,unit: string) => <g>{ring(x,y,14)}{text(x,y+5,unit)}</g>
const particles = [[54,60],[69,76],[87,54],[85,84],[107,66],[75,106],[102,99],[53,96],[96,120]]
const emptyVessel = line('M97 34v119h190V34')
const powerCircuit = <>
  {line('M70 117V54h44m28 0h82m58 0h32v63H205m-14 0H70M191 105v24m14-19v14')}
  {meter(128,54,'A')}{box(224,44,58,20)}{text(253,59,'R')}
  {line('M211 54v36h28m28 0h28V54')}{meter(253,90,'V')}
  {point(211,54)}{point(295,54)}{text(251,28,'待测元件')}{text(177,121,'+')}
</>

export const physicsFigures: Record<string, ReactNode> = {
  'sound-medium': <>{arrow(91,47,313,47)}{text(204,33,'声波传播方向')}
    {[53,121,244,308].map(x=><g key={x}>{[0,12,24].map(dx=><g key={dx}>{[78,98,118].map(y=><g key={y}>{point(x+dx,y,3)}</g>)}</g>)}</g>)}
    {[170,205,278,357].map(x=><g key={x}>{[78,98,118].map(y=><g key={y}>{point(x,y,3)}</g>)}</g>)}
    {text(66,149,'较密')}{text(185,149,'较疏')}{text(258,149,'较密')}{arrow(99,171,137,171,'fig-second')}
    {arrow(137,171,99,171,'fig-second')}{text(221,176,'局部粒子往返振动')}</>,
  'virtual-lens': <>{line('M32 103h320','fig-dash')}{line('M196 25q-18 78 0 146 18-68 0-146z','fig-fill')}
    {line('M153 74H196L347 125M153 74L306 177','fig-accent')}
    {line('M110 45L196 74M110 45L153 74','fig-dash')}{arrow(153,103,153,74)}{arrow(110,103,110,45,'fig-second')}
    {point(110,103)}{point(196,103)}{point(282,103)}{text(110,124,'F')}{text(282,124,'F')}
    {text(192,128,'O')}{text(155,148,'物体')}{text(111,29,'正立虚像')}{text(304,32,'出射光发散')}</>,
  'depth-pressure': <>{line('M50 49v103h287V49','fig-fill')}{line('M50 60h287','fig-accent')}
    {line('M107 60v63m0-31h104m-104 31h170','fig-dash')}{point(211,92)}{point(277,123)}
    {text(211,86,'甲')}{text(279,117,'乙')}{text(77,82,'浅')}{text(75,118,'深')}
    {arrow(215,92,246,92)}{arrow(282,123,329,123,'fig-second')}{text(193,176,'静止、均匀液体中，压强随深度增加')}</>,
  'float-states': <>{[[29,52],[148,72],[267,91]].map(([x,y],i)=><g key={x}>
    {box(x,71,88,71,'fig-shade')}{line('M'+x+' 57v85h88V57')}{box(x+30,y,28,34)}
    {line(i===0?'M30 71h86':'M'+x+' 71h88','fig-accent')}
    {text(x+44,166,['漂浮','悬浮','仍在下沉'][i])}
    {arrow(x+44,y+17,x+44,y-10)}{arrow(x+44,y+19,x+44,y+(i===2?55:46),'fig-second')}
  </g>)}</>,
  'parallel-resistors': <>{line('M63 92V48h97m64 0h96v89h-96m-64 0H63V92M37 92h26M320 92h27')}
    {box(160,39,64,18)}{box(160,128,64,18)}{text(191,27,'10 Ω')}{text(191,168,'10 Ω')}
    {arrow(72,92,108,92)}{arrow(99,36,142,36)}{arrow(99,123,142,123)}
    {text(188,96,'两支路跨接同一对节点')}{text(188,114,'对应相同电压')}{point(63,92)}{point(320,92)}</>,
  'energy-bars': <>{text(66,54,'总功')}{box(105,35,244,29)}{text(226,55,'100 J')}
    {text(62,116,'有用功')}{box(105,97,171,29,'fig-shade')}{text(190,117,'70 J')}
    {box(276,97,73,29)}{text(313,117,'30 J')}{text(312,149,'额外功')}{text(191,174,'70 J + 30 J = 100 J')}</>,
  'heat-balance': <>{box(45,61,95,53)}{box(245,61,95,53,'fig-shade')}{arrow(144,87,239,87,'fig-second')}
    {text(93,93,'热水')}{text(291,93,'冷水')}{text(192,72,'传递能量')}
    {text(92,139,'内能减少')}{text(289,139,'内能增加')}{text(191,173,'忽略与环境交换时，两者热量等大')}</>,
  ruler: <>{box(44,77,296,48)}{box(124,46,144,25,'fig-shade')}
    {Array.from({length:81},(_,i)=><g key={i}>{line('M'+(52+i*3.6)+' 77v'+(i%10===0?17:i%5===0?12:7))}
      {i%10===0 && text(52+i*3.6,113,String(i/10))}</g>)}
    {line('M124 69v29M268 69v29','fig-dash')}{text(320,145,'cm')}{text(195,159,'6 cm − 2 cm = 4 cm')}</>,
  motion: <>{line('M35 59h312')}{[49,95,141,187,233,279,325].map(x=><g key={x}>{line('M'+x+' 54v10')}</g>)}
    {box(56,35,39,14)}{ring(65,51,4)}{ring(85,51,4)}{box(283,35,39,14,'fig-shade')}{ring(292,51,4)}{ring(312,51,4)}
    {arrow(107,40,268,40)}{text(192,30,'以地面为参照')}
    {arrow(55,153,55,74)}{arrow(55,153,347,153)}{line('M55 153l93-24h76l102-49','fig-accent')}
    {text(42,82,'路程')}{text(320,173,'时间')}{text(185,121,'停留')}</>,
  wave: <>{line('M44 48h298M44 118h298','fig-dash')}
    {wave(44,48,298,13,2)}{wave(44,118,298,24,4)}
    {arrow(44,154,342,154)}{text(190,175,'相同时间范围')}{text(55,22,'慢振动')}{text(324,85,'快振动')}</>,
  echo: <>{box(48,62,48,46)}{box(312,31,20,102,'fig-shade')}{text(70,137,'收发器')}{text(323,156,'障碍物')}
    {arrow(97,71,306,71)}{arrow(306,100,97,100,'fig-second')}{text(196,62,'发出声波')}{text(197,120,'回声返回')}</>,
  noise: <>{flow(['声源','传播路径','接收者'],63)}{text(65,128,'关闭设备')}{text(181,128,'设置屏障')}{text(297,128,'使用耳罩')}</>,
  thermo: <>{box(74,58,225,35)}{line('M86 68h158','fig-second')}{ring(73,68,14)}
    {Array.from({length:21},(_,i)=><g key={i}>{line('M'+(109+i*8)+' 93v'+(i%5===0?13:7))}
      {i%5===0 && text(109+i*8,126,String(i-10))}</g>)}
    {line('M244 68v27','fig-dash')}{text(244,48,'液柱末端')}{text(306,124,'℃')}{text(193,154,'视线与液柱末端平齐')}</>,
  heatcurve: <>{graph('温度','加热时间')}{line('M55 132l101-53h101l64-42','fig-accent')}
    {line('M55 79h101','fig-dash')}{text(210,68,'物态变化平台')}{text(210,109,'仍在吸热')}</>,
  states: <>{box(23,70,82,35,'fig-shade')}{box(151,70,82,35)}{box(279,70,82,35)}
    {text(64,92,'固态')}{text(192,92,'液态')}{text(320,92,'气态')}
    {[0,128].map(offset=><g key={offset}>{arrow(107+offset,80,149+offset,80)}{arrow(149+offset,98,107+offset,98,'fig-second')}</g>)}
    {line('M67 67Q172-12 299 67m-9-3 9 3-5-8','fig-accent')}{text(185,32,'升华')}
    {line('M298 113Q177 186 66 113m8 1-8-1 4 7','fig-second')}{text(182,168,'凝华')}
    {text(128,72,'熔化')}{text(255,72,'汽化')}{text(128,117,'凝固')}{text(255,117,'液化')}</>,
  pinhole: <>{line('M187 27v57m0 12v57M321 24v128')}{arrow(64,120,64,42)}
    {line('M64 42L321 142M64 120L321 58','fig-second')}{arrow(321,58,321,142)}
    {text(61,153,'物体')}{text(187,171,'小孔')}{text(320,171,'倒立实像')}</>,
  reflection: <>{line('M43 120h298')}{line('M192 25v117','fig-dash')}
    {arrow(73,49,192,120)}{arrow(192,120,311,49)}
    {line('M162 102a35 35 0 0 1 30-17m0 0a35 35 0 0 1 30 17','fig-second')}
    {text(158,79,'i')}{text(227,79,'r')}{text(192,18,'法线')}{text(190,154,'入射角 i = 反射角 r')}</>,
  mirror: <>{line('M192 19v129')}{line('M108 69L192 55L80 36M108 69L192 102L81 146','fig-accent')}
    {line('M192 55L276 69L192 102M108 69H276','fig-dash')}{point(108,69)}{point(276,69)}
    {text(108,105,'物点')}{text(276,102,'虚像')}{text(193,168,'平面镜')}</>,
  refraction: <>{box(39,83,306,67,'fig-shade')}{line('M192 21v126','fig-dash')}{arrow(71,36,192,83)}{arrow(192,83,257,143,'fig-second')}
    {text(305,64,'空气')}{text(305,116,'水')}{text(192,170,'进入水中，折射光偏向法线')}</>,
  spectrum: <>{line('M44 71h101','fig-accent')}<polygon points="144,119 188,40 234,119" className="fig-fill"/>
    {line('M170 71l54 19')} {['#b13c32','#c67b28','#429579','#6379c0','#986cc1'].map((color,i)=><path key={color} d={'M224 90L342 '+(88+i*13)} stroke={color} strokeWidth={2.5}/>)}
    {text(89,58,'白光')}{text(189,143,'三棱镜')}</>,
  'lens-rays': <>{line('M31 100h322','fig-dash')}{line('M192 26c-21 30-21 118 0 148 21-30 21-118 0-148z','fig-fill')}
    {line('M100 54H192L284 146','fig-second')}{line('M100 54L284 146','fig-accent')}
    {line('M100 54L192 146H284','fig-accent')}{arrow(100,100,100,54)}{arrow(284,100,284,146)}
    {point(146,100)}{point(238,100)}{text(146,119,'F')}{text(238,119,'F')}{text(100,125,'物')}{text(285,167,'实像')}</>,
  eye: <>{ring(213,91,62)}{line('M155 68q-18 23 0 46m101-64q38 41 0 82')}
    {line('M48 56h107l79 35-79 35H48','fig-accent')}{point(234,91)}
    {text(232,169,'近视模型：会聚点在视网膜前')}</>,
  'two-lenses': <>{line('M31 90h323','fig-dash')}{line('M100 33q-25 57 0 114 25-57 0-114zm185 0q-25 57 0 114 25-57 0-114z','fig-fill')}
    {arrow(45,90,45,65)}{line('M45 65h55l119 60h66l67-27M45 65l174 60 66 20 67 1','fig-accent')}
    {arrow(219,90,219,125,'fig-second')}{text(99,167,'物镜')}{text(221,151,'中间实像')}{text(286,167,'目镜')}</>,
  'balance-physics': <>{line('M86 71h212M192 71v61m-37 9 37-28 37 28M87 71l-28 62h57L87 71m210 0-29 62h57l-28-62')}
    {box(68,103,37,28,'fig-shade')}{box(275,110,45,21)}{box(216,63,13,16,'fig-shade')}
    {text(86,152,'物体')}{text(298,152,'砝码')}{text(224,53,'游码')}</>,
  density: <>{graph('质量 m','体积 V')}{line('M55 143l179-110','fig-second')}{line('M55 143l259-79','fig-accent')}
    {line('M199 55v88','fig-dash')}{point(199,54.5)}{point(199,99)}{text(254,34,'密度较大')}{text(316,57,'密度较小')}</>,
  cylinder: <>{[78,218].map((x,i)=><g key={x}>
    {box(x+1,i?66:91,78,i?69:44,'fig-shade')}{line('M'+x+' 33v103h80V33')}
    {[43,57,71,85,99,113,127].map(y=><g key={y}>{line('M'+(x+63)+' '+y+'h17')}</g>)}
    {i===1 && box(x+16,99,36,26)}{text(x+37,156,i?'浸没后 V₂':'放入前 V₁')}</g>)}
    {arrow(169,97,210,97)}</>,
  forces: <>{box(139,49,84,71)}{point(195,83)}{arrow(195,83,309,83)}{text(255,69,'方向、大小')}{text(194,104,'作用点')}
    {line('M76 123h234')}{text(190,157,'先选定受力物体，再画力')}</>,
  spring: <>{line('M78 30h236')}{line('M120 30v10l-9 7 18 8-18 8 18 8-18 8 9 7v12M252 30v10l-9 12 18 13-18 13 18 13-18 13 9 13v12')}
    {box(232,130,40,26)}{line('M120 98h192M272 129h40','fig-dash')}{arrow(308,100,308,128)}{text(337,119,'伸长量')}
    {text(121,145,'原长')}{text(249,175,'加挂重物')}</>,
  weight: <>{line('M54 146H337L54 64z','fig-fill')}<rect x="142" y="67" width="58" height="28" className="fig-shade" transform="rotate(16 171 92)"/>
    {arrow(174,85,174,151,'fig-second')}{point(174,85)}{text(198,132,'G 竖直向下')}</>,
  inertia: <>{line('M36 61h312M36 123h312')}
    {box(75,32,43,18)}{ring(84,54,6)}{ring(109,54,6)}{arrow(120,44,195,44)}{text(260,48,'阻力大')}
    {box(75,94,43,18)}{ring(84,116,6)}{ring(109,116,6)}{arrow(120,106,290,106)}{text(306,94,'阻力小')}
    {text(193,156,'从相同初速度开始比较')}</>,
  'balance-force': <>{box(158,47,68,76)}{point(192,84)}{arrow(192,84,74,84)}{arrow(192,84,310,84,'fig-second')}
    {text(99,70,'F₁')}{text(284,70,'F₂')}{text(192,151,'同一物体，等大、反向、共线')}</>,
  friction: <>{box(139,63,112,60)}{line('M43 124h300')}{arrow(164,106,63,106,'fig-second')}{arrow(200,49,308,49)}
    {text(98,92,'摩擦力')}{text(278,37,'木块运动')}{text(193,156,'两方向相反')}</>,
  pressure: <>{line('M43 127h298')}{box(63,89,89,38)}{box(255,57,38,70,'fig-shade')}
    {arrow(108,46,108,83)}{arrow(274,14,274,51)}{text(107,155,'接触面积大')}{text(274,155,'接触面积小')}</>,
  hydro: <>{box(98,53,188,99,'fig-shade')}{emptyVessel}
    {arrow(135,54,135,83)}{arrow(213,54,213,122,'fig-second')}{point(135,85)}{point(213,125)}
    {text(125,45,'液面')}{text(170,79,'h₁')}{text(244,109,'h₂')}{text(193,173,'h₂ > h₁，液体压强更大')}</>,
  atmosphere: <>{box(63,118,257,33,'fig-shade')}{line('M159 135V30h43v105')}{box(161,54,39,82,'fig-shade')}
    {arrow(107,79,107,116)}{arrow(258,79,258,116)}{text(95,70,'外界气压')}{text(268,70,'外界气压')}
    {line('M205 54h30v65h-30','fig-dash')}{text(244,101,'h')}{text(180,46,'低压区')}</>,
  'flow-physics': <>{line('M46 55Q191 90 338 55M46 126Q191 93 338 126','fig-accent')}
    {arrow(69,91,302,91,'fig-second')}{arrow(190,33,190,69)}{arrow(190,149,190,110)}
    {text(190,23,'两侧压强较大')}{text(190,171,'中间流速较快')}</>,
  buoyancy: <>{box(98,72,188,80,'fig-shade')}{emptyVessel}{box(155,48,76,75)}
    {box(156,73,74,49,'fig-shade')}{arrow(193,84,193,27)}{arrow(193,84,193,143,'fig-second')}
    {text(225,32,'浮力')}{text(225,144,'重力')}{text(193,174,'水下部分对应排开液体的体积')}</>,
  work: <>{box(62,67,61,43)}{box(265,67,61,43,'fig-shade')}{arrow(90,51,209,51)}
    {line('M40 111h309')}{arrow(92,142,295,142,'fig-second')}{text(154,40,'拉力 F')}{text(193,163,'同向位移 s')}</>,
  power: <>{graph('功 W','时间 t')}{line('M55 143l150-115','fig-second')}{line('M55 143l242-115','fig-accent')}
    {line('M55 46h221','fig-dash')}{text(113,37,'同样的功')}{text(215,23,'用时短')}{text(307,23,'用时长')}</>,
  energy: <>{line('M44 40c90 0 86 91 160 91 61 0 82-60 138-65')}
    {ring(59,25,13)}{ring(204,117,13)}{arrow(219,113,264,113,'fig-second')}
    {text(114,28,'势能较大')}{text(203,159,'低处动能较大')}</>,
  lever: <>{line('M49 83h286M169 83l-23 42h46z','fig-fill')}{point(169,83)}
    {arrow(71,83,71,137)}{arrow(307,83,307,137,'fig-second')}{line('M71 72h98m0 0h138M71 64v13M307 64v13','fig-dash')}
    {text(122,62,'阻力臂')}{text(240,62,'动力臂')}{text(170,151,'支点 O')}{text(71,154,'F₂')}{text(307,154,'F₁')}</>,
  pulley: <>{line('M70 29h249M91 29v74c0 48 76 48 76 0V56c0-48 76-48 76 0v51','fig-accent')}
    {ring(205,56,38)}{ring(129,103,38)}{line('M129 103v48')}{box(103,151,52,22,'fig-shade')}{arrow(243,86,243,126,'fig-second')}
    {text(288,127,'拉力')}{text(205,61,'定')}{text(129,108,'动')}{text(62,89,'①')}{text(185,100,'②')}</>,
  efficiency: <>{box(43,54,298,41)}{box(43,54,203,41,'fig-shade')}{text(151,79,'有用输出')}{text(292,79,'额外损耗')}
    {line('M43 109v11h298v-11')}{text(192,148,'有用输出 ÷ 总输入 = 效率')}</>,
  particles: <>{box(28,40,120,100)}{box(235,40,120,100)}{arrow(157,89,226,89)}
    {particles.map(([x,y],i)=><g key={i}>{point(x,y,3)}{point(248+(i%3)*45,55+Math.floor(i/3)*34,3)}</g>)}
    {text(88,163,'较集中')}{text(295,163,'逐渐分散')}</>,
  'heat-transfer': <>{box(53,43,86,42)}{box(242,43,86,42,'fig-shade')}{arrow(144,64,236,64)}
    {text(97,69,'温度较高')}{text(285,69,'温度较低')}{text(190,53,'热传递')}
    {box(82,120,220,29)}{text(192,140,'做功也能改变内能')}</>,
  'specific-heat': <>{graph('温度 T','加热时间')}{line('M55 130l240-96','fig-second')}{line('M55 130l240-53','fig-accent')}
    {line('M230 60v83','fig-dash')}{text(312,36,'升温快')}{text(315,77,'升温慢')}</>,
  engine: <>{flow(['吸气 ↓','压缩 ↑','做功 ↓','排气 ↑'],70)}
    {text(186,47,'箭头表示活塞活动方向')}{text(191,135,'进气 → 压缩混合物 → 膨胀 → 排废气')}</>,
  charges: <>{[102,279].map(x=><g key={x}>{ring(x,49,18)}{text(x,54,'+')}{ring(x,124,18)}{text(x,129,x===102?'+':'−')}</g>)}
    {arrow(80,49,36,49)}{arrow(302,49,346,49)}{arrow(124,124,171,124)}{arrow(257,124,210,124)}{text(191,52,'相斥')}{text(191,160,'相吸')}</>,
  'circuit-basic': <>{line('M153 124H57V53h129m35 0h64m26 0h17v71H167m-14-12v24m14-20v16M186 53l32-17')}
    {lamp(298,53)}{point(186,53)}{point(221,53)}{arrow(125,124,73,124)}{text(139,114,'+')}{text(180,116,'−')}
    {text(197,78,'开关断开')}{text(192,158,'箭头表示接通后的电流方向')}</>,
  'parallel-circuit': <>{line('M145 150H53V94h58m161 0h59v56H159m-14-12v24m14-20v16M111 94V55h67m26 0h68v39m-161 0v34h67m26 0h68V94')}
    {lamp(191,55)}{lamp(191,128)}{point(111,94)}{point(272,94)}
    {arrow(130,40,170,40)}{arrow(130,112,170,112,'fig-second')}{text(83,83,'分流')}{text(302,82,'汇合')}{text(133,143,'+')}</>,
  meter: <>{line('M80 112V59h57m28 0h61m26 0h51v53H199m-14 0H80M185 100v24m14-20v16')}{meter(151,59,'A')}
    {lamp(239,59)}{text(192,151,'在待测路径中串入电流表')}</>,
  voltmeter: <>{line('M79 128V59h69m26 0h132v69H202m-14 0H79M188 115v26m14-22v18M135 59V28h12m28 0h12v31')}
    {meter(161,28,'V')}{lamp(161,59)}{point(135,59)}{point(187,59)}{text(251,97,'表跨接灯两端')}</>,
  resistance: <>{line('M53 47h123M53 80h278','fig-accent')}
    {line('M53 112h123','fig-accent')}<path d="M53 141h123" strokeWidth="7" className="fig-second"/>
    {text(253,51,'同材料、同粗细')}{text(265,111,'同材料、同长度')}{text(234,163,'再分别比较长度、粗细')}</>,
  'slider-resistor': <>{box(63,67,257,24)}{box(64,68,142,22,'fig-shade')}
    {line('M64 79H40v39m167-42V37h108v86','fig-accent')}{arrow(207,47,207,77,'fig-second')}
    {text(137,113,'有效阻值段')}{text(206,28,'滑片')}{text(301,149,'上端接点')}</>,
  'iv-graph': <>{graph('电流 I','电压 U')}{line('M55 143l141-110','fig-second')}{line('M55 143l254-86','fig-accent')}
    {text(223,35,'小电阻')}{text(319,49,'大电阻')}</>,
  'ohm-meter': powerCircuit,
  'power-rating': <>{box(77,42,230,70)}{text(192,68,'额定电压 6 V　额定功率 3 W')}{text(192,91,'此工作点电流 0.5 A')}
    {text(192,143,'电能 W = 实际电功率 P × 时间 t')}</>,
  'safe-home': <>{line('M61 35h282M61 143h282')}{text(36,39,'火线')}{text(36,148,'零线')}
    {line('M143 35v21m0 24v17m0 26v20M143 56l13 22')}{lamp(143,110)}
    {line('M278 35v34m32 35v39m-16-39v22h55','fig-accent')}{box(263,69,62,35)}
    {text(294,90,'插座')}{text(334,118,'地线')}{text(146,165,'照明支路')}{text(291,165,'插座支路')}</>,
  magnetic: <>{box(103,71,177,40)}{box(103,71,88,40,'fig-shade')}{text(148,96,'N')}{text(235,96,'S')}
    {line('M103 81C41 15 341 15 280 81M103 100c-62 66 238 66 177 0','fig-accent')}
    {arrow(173,36,205,36)}{arrow(173,146,205,146)}{text(192,16,'外部磁感线方向')}</>,
  'wire-field': <>{box(111,65,162,48)}{[120,147,174,201,228,255].map(x=><g key={x}>{line('M'+x+' 52q18 37 0 74','fig-accent')}</g>)}
    {arrow(152,148,236,148,'fig-second')}{arrow(194,90,241,90)}{text(91,94,'S')}{text(291,94,'N')}{text(194,170,'线圈电流方向与磁场方向相关')}</>,
  relay: <>{box(30,55,123,64)}{box(233,55,120,64,'fig-shade')}
    {text(91,80,'控制电路')}{text(91,103,'电磁铁')}{text(293,80,'工作电路')}{text(293,103,'触点、负载')}
    {arrow(154,87,232,87,'fig-second')}{text(193,73,'吸合')}{text(190,153,'磁力改变触点状态')}</>,
  motor: <>{box(37,55,56,73,'fig-shade')}{box(291,55,56,73)}{text(66,97,'N')}{text(318,97,'S')}
    {arrow(99,92,286,92)}<polygon points="129,113 165,61 254,61 218,113" className="fig-fill"/>
    {arrow(146,88,146,36,'fig-second')}{arrow(237,88,237,143,'fig-second')}{text(192,166,'两侧受相反方向的力')}</>,
  generator: <>{[63,96,129].map(y=><g key={y}>{arrow(73,y,295,y)}</g>)}
    {line('M169 57V39H302v17m0 28v64H169v-17','fig-second')}{meter(302,70,'G')}
    {line('M169 54v83','fig-second')}{arrow(191,82,191,39,'fig-second')}{text(200,167,'闭合回路中的导体横切磁感线')}</>,
  signal: <>{flow(['声音','话筒','传输链路','听筒'],78)}{text(189,145,'振动 → 信号 → 振动')}</>,
  'em-wave': <>{line('M44 88h298','fig-dash')}{wave(44,88,298,27,3)}
    {line('M69 49v-14h99v14')}{text(119,25,'波长 λ')}{arrow(44,139,342,139)}{text(273,162,'传播方向')}</>,
  fiber: <>{box(41,40,302,104)}{box(41,64,302,56,'fig-shade')}{line('M42 105l78-41 106 56 106-56','fig-second')}
    {text(211,58,'包层')}{text(229,92,'纤芯')}{text(194,167,'光沿纤芯传播，可在边界全反射')}</>,
  'energy-chain': <>{flow(['初始能源','转换装置','能量输送','终端利用'],68)}
    {arrow(151,105,151,140,'fig-second')}{text(225,145,'部分能量转移到环境')}</>,
  solar: <>{ring(78,85,29)}{text(78,90,'太阳')}{arrow(110,70,220,51,'fig-second')}{arrow(110,101,220,125,'fig-second')}
    {box(222,30,118,42,'fig-shade')}{box(222,105,118,42)}{text(282,56,'光伏发电')}{text(282,130,'光热利用')}</>,
}
