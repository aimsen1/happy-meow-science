import type { ReactNode } from 'react'
import { foundingChemistryFigures } from './chemistryFigures/Foundations'
import { waterAndEquationFigures } from './chemistryFigures/WaterAndEquations'
import { materialChemistryFigures } from './chemistryFigures/Materials'
import { solutionChemistryFigures } from './chemistryFigures/Solutions'
import { lifeChemistryFigures } from './chemistryFigures/Life'
import { conceptVisualFigures } from './chemistryFigures/ConceptVisuals'
import { exploreFigures } from './chemistryFigures/Explore'

const label = (x: number, y: number, text: string) => <text x={x} y={y}>{text}</text>
const line = (d: string, className?: string) => <path d={d} className={className}/>
const rect = (x: number, y: number, width: number, height: number, className = 'fig-fill') =>
  <rect x={x} y={y} width={width} height={height} rx="3" className={className}/>
const ball = (x: number,y: number,r=6,alternate=false) => <circle cx={x} cy={y} r={r} className={alternate?'fig-shade':'fig-fill'}/>

function steps(...labels: string[]) {
  const width = 344 / labels.length
  return labels.map((labelText,i)=><g key={labelText}>
    {rect(22+i*width,69,width-18,38,i===0?'fig-shade':'fig-fill')}{label(13+(i+.5)*width,93,labelText)}
    {i<labels.length-1 && line('M'+(4+(i+1)*width)+' 88h18m-6-4 6 4-6 4','fig-accent')}
  </g>)
}
function beaker(x: number,y: number,width=100,height=90,fill='fig-shade') {
  return <g>{rect(x+1,y+height*.33,width-2,height*.67-1,fill)}
    {line('M'+x+' '+y+'v'+height+'h'+width+'v-'+height)}</g>
}
const circuit = line('M87 39h44m0-7v14m14-17v20m0-10h143v80M87 39v80')
const ions = [[29,58],[97,72],[37,100],[85,110],[146,105],[142,64],[182,87]]
const color = ['#aa475e','#9773c5','#3973a6','#368676']

export const chemistryFigures: Record<string, ReactNode> = {
  ...foundingChemistryFigures,
  ...waterAndEquationFigures,
  ...materialChemistryFigures,
  ...solutionChemistryFigures,
  ...lifeChemistryFigures,
  ...conceptVisualFigures,
  ...exploreFigures,
  changes: <>{steps('变化前','比较物质','变化后')}{label(191,139,'状态或形状改变？是否有新物质？')}</>,
  evidence: <>{steps('提出问题','对照实验','记录现象','证据解释')}{label(192,144,'每次只改变要检验的条件')}</>,
  'lab-tools': <>{rect(160,25,70,130)}
    {line('M162 75Q195 96 228 75V153H162Z','fig-shade')}
    {[35,49,63,77,91,105,119,133].map(y=><g key={y}>{line('M211 '+y+'h18')}</g>)}
    {line('M56 85h283','fig-dash')}{label(99,76,'平视')}{label(290,76,'凹液面最低处')}</>,
  air: <>{rect(35,55,300,52)}{rect(35,55,234,52,'fig-shade')}
    {rect(332,55,3,52,'fig-second')}{label(148,87,'氮气约 78%')}{label(302,87,'21%')}
    {line('M335 110l18 30M298 110l-19 30')}{label(260,157,'氧气')}{label(339,157,'其他约 1%')}</>,
  oxygen: <>{rect(103,37,172,106)}{ball(163,66,8,true)}{ball(178,66,8,true)}
    {ball(218,110,8,true)}{ball(233,110,8,true)}{line('M38 104l113-29','fig-second')}
    {line('M137 82q20-10 10-20 19 8 4 18','fig-second')}{label(86,137,'带火星木条')}{label(199,163,'较高浓度氧气支持复燃')}</>,
  'gas-choice': <>{rect(44,44,111,67)}{rect(224,44,117,67,'fig-shade')}
    {line('M155 78h69m-9-5 9 5-9 5','fig-accent')}{label(100,69,'发生装置')}{label(100,91,'看反应条件')}
    {label(283,69,'收集装置')}{label(283,91,'看水溶性、密度')}{label(192,144,'从材料到产物，分别使用两组依据')}</>,
  particles: <>{rect(21,40,144,89)}{rect(217,40,144,89,'fig-shade')}
    {ions.map(([x,y],i)=><g key={i}>{ball(32+x%65,50+y%67,4)}{ball(227+((x+y)*3)%120,49+y%67,4)}</g>)}
    {line('M170 85h40m-7-5 7 5-7 5','fig-accent')}{label(90,155,'起初集中')}{label(288,155,'逐渐扩散')}</>,
  atom: <>{[27,52,70].map(r=><circle key={r} cx="163" cy="90" r={r} className="fig-dash"/>)}
    {ball(163,90,14,true)}{label(163,95,'核')}
    {[[137,87],[189,88],[128,53],[201,125],[128,129],[198,51],[111,90],[215,90],[161,38],[162,142],[233,90]].map(([x,y])=><g key={x+','+y}>{ball(x,y,4)}</g>)}
    {line('M239 90h43','fig-accent')}{label(297,81,'最外层')}{label(296,125,'例：钠原子 2,8,1')}</>,
  elements: <>{rect(112,27,160,120)}{label(192,62,'11 · 原子序数')}
    <text x="192" y="100" style={{fontSize:26,fontWeight:700}}>Na</text>{label(192,128,'钠 · 相对原子质量约 23')}</>,
  'water-cycle': <>{steps('蒸发','凝结','降水','地表径流')}{line('M307 110q40 65-218 44-42-4-33-44m-5 7 5-7 2 9','fig-accent')}{label(176,140,'汇入河湖海洋')}</>,
  'water-filter': <>
    <path d="M43 38H192L124 110H110Z" className="fig-fill"/>
    <path d="M57 47H178L117 104Z" className="chem-gold"/>
    <path d="M77 64H158L117 100Z" className="chem-water"/>
    {line('M110 110v34h14v-34')}
    {line('M86 11l10 54','fig-accent')}
    {[99,124,140].map((x,i)=><circle key={i} cx={x} cy={i===1?83:71} r="5" className="chem-mineral"/>)}
    {line('M146 71L204 49h12','fig-second')}{label(291,53,'泥沙被滤纸截留')}
    {line('M103 124h7v47h114v-47h5')}
    <path d="M112 152H222V169H112Z" className="chem-water"/>
    {line('M115 143v13','fig-accent')}
    {line('M193 158L257 123h29','fig-accent')}{label(296,114,'盐随水通过')}
  </>,
  'water-split': <>{beaker(46,80,289,79)}{circuit}{line('M69 56h55v93H69zM261 56h55v93h-55z')}
    {rect(70,57,53,37,'fig-fill')}{rect(262,57,53,18,'fig-fill')}{label(97,74,'H₂')}{label(289,71,'O₂')}
    {label(76,32,'−')}{label(264,32,'+')}{label(183,178,'同温同压体积约 2 : 1')}</>,
  formula: <>{rect(81,44,222,71)}<text x="192" y="87" style={{fontSize:29}}>2 H₂ O</text>
    {line('M151 93l-29 26M208 92l33 27','fig-dash')}{label(111,144,'系数：两份水')}{label(268,144,'下标：每份含两个氢原子')}</>,
  conservation: <>{steps('2H₂ 和 O₂','原子重排','2H₂O')}{label(192,145,'两侧各有 4 个氢原子、2 个氧原子')}</>,
  balance: <>{steps('写正确的式子','只调前系数','逐种核查原子')}{label(191,144,'2Mg + O₂ → 2MgO')}</>,
  'mass-ratio': <>{steps('配平','系数乘相对质量','按比例求解')}{label(192,147,'同一列上下始终对应同一种物质')}</>,
  carbon: <>{line('M39 66l28-16 28 16v32l-28 16-28-16zM95 66l28-16 28 16v32l-28 16-28-16z')}
    {[[39,66],[67,50],[95,66],[95,98],[67,114],[39,98],[123,50],[151,66],[151,98],[123,114]].map(([x,y])=><g key={x+','+y}>{ball(x,y,4)}</g>)}
    {line('M270 36l-63 79h126l-63-79m0 0v101m-63-22 63 22 63-22')}
    {[[270,36],[207,115],[333,115],[270,137]].map(([x,y])=><g key={x+','+y}>{ball(x,y,5,true)}</g>)}
    {label(94,156,'片层连接')}{label(268,164,'空间连接示意')}</>,
  'carbon-oxides': <>{rect(28,39,145,101)}{rect(211,39,145,101,'fig-shade')}
    {ball(88,79,12)}{ball(111,79,12,true)}{ball(264,79,12,true)}{ball(287,79,12)}{ball(310,79,12,true)}
    {label(100,118,'CO · 可燃')}{label(284,118,'CO₂ · 通常不燃')}{label(192,166,'一个原子之差，物质性质明显不同')}</>,
  'fire-triangle': <>{line('M191 27L103 145h177Z','fig-fill')}{label(192,19,'可燃物')}{label(82,163,'氧化剂')}{label(300,163,'足够温度')}
    {label(193,112,'燃烧条件')}</>,
  fuel: <>{rect(45,52,296,54)}{rect(45,52,170,54,'fig-shade')}{label(135,83,'有效利用')}{label(279,83,'其他能量路径')}
    {line('M45 114v12h296v-12')}{label(188,152,'按热值估算的总放热量')}</>,
  alloy: <>{rect(77,33,225,110)}
    {Array.from({length:36},(_,i)=><g key={i}>{ball(93+26*(i%8),51+19*Math.floor(i/8),7,[6,10,21,24,34].includes(i))}</g>)}
    {label(190,167,'组分与结构可共同改变材料性能')}</>,
  'metal-rank': <>{steps('Mg','Fe','H','Cu','Ag')}{label(192,52,'常见顺序节选 · 活动性由强到弱')}{label(192,143,'化学证据要在可比条件下解读')}</>,
  rust: <>{[34,151,269].map((x,i)=><g key={x}>{beaker(x,41,80,84,i===0?'fig-fill':'fig-shade')}
    {line('M'+(x+19)+' 101l40-33','fig-second')}{i===2&&ball(x+47,83,8,true)}
    {label(x+40,145,['干燥空气','隔绝氧气','潮湿空气'][i])}</g>)}
    {label(191,172,'第三组同时提供水和氧')}</>,
  solution: <>{beaker(42,36,128,100)}{beaker(218,36,128,100)}
    {ions.map(([x,y],i)=><g key={i}>{ball(47+x%109,73+y%56,3)}{ball(224+x%108,74+y%51,5,true)}</g>)}
    {label(105,161,'均一溶液')}{label(281,161,'液滴分散示意')}</>,
  solubility: <>{line('M57 27v114h277M57 28l-4 7m4-7 4 7m274 106-7-4m7 4-7 4')}
    {line('M57 127q129-21 235-96','fig-accent')}{line('M57 105q145-5 252-18','fig-second')}
    {line('M199 141V89H57','fig-dash')}{label(44,17,'溶解度 / g')}{label(303,163,'温度')}{label(205,81,'查交点')}</>,
  concentration: <>{rect(35,58,118,49)}{rect(35,58,36,49,'fig-shade')}{rect(204,58,144,49)}{rect(204,58,36,49,'fig-shade')}
    {line('M161 82h35m-7-5 7 5-7 5')}{label(94,136,'原溶液')}{label(278,136,'加水后')}{label(192,165,'阴影同宽：所含溶质质量相同')}</>,
  indicator: <>{[56,149,241].map((x,i)=><g key={x}><rect x={x} y="52" width="87" height="53" rx="5" fill={color[i]}/>
    {label(x+44,132,['酸性 · 红','中性附近 · 紫','碱性 · 蓝'][i])}</g>)}{label(192,34,'石蕊颜色示意')}</>,
  neutralization: <>{rect(30,58,92,43)}{rect(145,58,94,43,'fig-shade')}{rect(261,58,93,43)}
    {label(76,84,'酸提供 H⁺')}{label(192,84,'生成 H₂O')}{label(307,84,'碱提供 OH⁻')}
    {line('M122 80h21m-6-4 6 4-6 4M261 80h-21m6-4-6 4 6 4','fig-accent')}
    {label(192,146,'H⁺ + OH⁻ → H₂O；过量的一方会影响 pH')}</>,
  salts: <>{beaker(39,43,117,80)}{beaker(234,43,117,80)}{line('M159 84h68m-8-5 8 5-8 5')}
    {[0,1,2,3,4,5,6].map(i=><g key={i}>{ball(245+i*14,117,4,true)}</g>)}
    {label(95,151,'反应前离子在水中')}{label(291,151,'反应后出现沉淀')}</>,
  fertilizer: <>{steps('N · 氮','P · 磷','K · 钾')}{label(192,147,'根据养分比例与实际需求比较肥料')}</>,
  nutrition: <>{rect(70,39,245,108)}{line('M70 74h245M70 111h245M196 39v108')}
    {label(133,62,'营养项目')}{label(253,62,'每 100 g')}{label(133,98,'蛋白质')}{label(253,98,'10 g')}{label(133,134,'钠')}{label(253,134,'90 mg')}</>,
  'diet-elements': <>{steps('Ca · 钙','Fe · 铁','I · 碘')}{label(192,147,'骨骼与牙齿 · 血红蛋白 · 甲状腺相关功能')}</>,
  polymer: <>{line('M45 57l28 19 33-19 31 19 29-19 31 19 32-19 31 19 32-19 33 19M45 103l28 19 33-19 31 19 29-19 31 19 32-19 31 19 32-19 33 19','fig-accent')}
    {line('M107 57v46M198 76v46M293 57v46','fig-second')}{label(192,155,'长链之间可能发生交联')}</>,
}
