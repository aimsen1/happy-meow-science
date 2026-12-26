import type { ReactNode } from 'react'
import { arrow, atom, box, colorBox, cup, ink, row, text } from './shared'
const carbon = (x:number,y:number,r=9) => atom(x,y,r,'mineral',r>=12?'C':undefined)
const flame = (x:number,y:number) => <path className="chem-shape chem-gold" d={'M'+x+' '+y+'q-21-2-16-21 2-8 15-24 1 8 5 15 12 15 12 24-3 6-16 6z'}/>
function carbonRing(x:number,y:number,r:number,sides = 6) {
  const pts=Array.from({length:sides},(_,i)=>[x+r*Math.cos(2*Math.PI*i/sides),y+r*Math.sin(2*Math.PI*i/sides)])
  return <g><polygon points={pts.map(p=>p.join(',')).join(' ')}/>{pts.map(([a,b],i)=><g key={i}>{carbon(a,b,3.5)}</g>)}</g>
}
const combustionConditions = [['可燃物','green'],['氧化剂','blue'],['足够温度','gold']] as const
const rustTrial = (x:number,i:number) => <g>
  {ink('M'+(x-23)+' 44h46m-42 0v81a19 19 0 0 0 38 0V44','fig-fill')}
  {i===0 ? colorBox(x-17,134,34,10,'mineral'):colorBox(x-17,i===1?80:121,34,i===1?64:23,'water')}
  {i===1 && colorBox(x-17,71,34,8,'gold')}
  {ink('M'+(x-9)+' 124l19-38m-23 36 9 5','fig-accent')}
  {i===2 && [0,1,2].map(j=><g key={j}>{atom(x-3+j*4,123-j*7,4,'red')}</g>)}
</g>

export const materialChemistryFigures: Record<string,ReactNode> = {
  'carbon-structures': <>
    {carbonRing(51,55,20)}{carbonRing(81,72,20)}
    <g opacity=".62">{carbonRing(51,91,20)}{carbonRing(81,108,20)}</g>
    {ink('M188 37v51m0 0-35 28m35-28 39 16m-39-16v47','fig-accent')}
    {[[188,37],[188,88],[153,116],[227,104],[188,135]].map(([x,y],i)=><g key={i}>{carbon(x,y,6)}</g>)}
    <circle cx="309" cy="85" r="46" className="fig-fill"/>
    <ellipse cx="309" cy="85" rx="20" ry="46" className="fig-dash"/>
    <ellipse cx="309" cy="85" rx="46" ry="20" className="fig-dash"/>
    {carbonRing(309,85,25,5)}{text(66,160,'石墨片层')}{text(191,160,'金刚石局部')}{text(311,160,'C₆₀ 笼状轮廓')}
  </>,
  adsorption: <>
    <path d="M115 41l110-12 53 46-26 56-79 18-83-32-8-34z" className="chem-shape chem-mineral"/>
    {[ [136,61], [192,54], [240,77], [154,116], [209,115], [115,96] ].map(([x,y],i)=><ellipse key={i} cx={x} cy={y} rx="13" ry="7" className="fig-open"/>)}
    {[[138,61],[164,115],[244,77],[207,115],[67,121],[314,102],[318,54]].map(([x,y],i)=><g key={i}>{atom(x,y,4.5,'gold')}</g>)}
    {arrow(306,44,254,71)}{text(317,32,'局部孔隙')}{text(193,173,'部分粒子富集在孔隙和表面')}
  </>,
  'co2-test': <>
    {cup(34,58,104,81,.59)}{cup(235,58,113,81,.59)}
    {ink('M204 31h63v90','fig-accent')}{arrow(267,63,267,91)}
    {[0,1,2,3,4,5,6,7,8,9,10,11].map(i=><g key={i}>{atom(244+i%6*16,106+Math.floor(i/6)*18,3.8,'mineral')}</g>)}
    {arrow(151,104,220,104)}{text(85,162,'澄清石灰水')}{text(296,162,'出现固体小颗粒')}
    {text(213,23,'CO₂')}
  </>,
  'co2-water': <>
    {[18,138,258].map((x,i)=><g key={x}>
      {box(x,56,108,52)}{colorBox(x+18,72,72,19,i===2?'red':'purple')}
      {text(x+54,132,['干纸 + CO₂','湿纸 + 空气','湿纸 + CO₂'][i])}
      {text(x+54,155,i===2?'呈酸性红色':'保持原色')}</g>)}
    {text(192,34,'紫色石蕊试纸在三种条件下')}
  </>,
  'carbon-molecules': <>
    {box(25,46,145,77)}{box(195,46,162,77)}
    {ink('M82 83h35M232 83h86','fig-accent')}
    {carbon(74,83,19)}{atom(120,83,19,'red','O')}
    {atom(232,83,17,'red','O')}{carbon(274,83,18)}{atom(317,83,17,'red','O')}
    {text(94,151,'CO · 一氧化碳')}{text(275,151,'CO₂ · 二氧化碳')}
  </>,
  'fire-conditions': <>
    {ink('M192 32 58 151h268z','fig-fill')}{flame(192,122)}
    {text(193,25,'足够高的温度')}{text(79,173,'可燃物')}{text(302,173,'氧气等氧化剂')}
  </>,
  'fire-strategies': <>
    {combustionConditions.map(([title,tone],i)=><g key={title}>
      {colorBox(23+119*i,43,99,40,tone)}{text(72+119*i,66,title)}
      {arrow(72+119*i,90,72+119*i,113)}
      {text(72+119*i,137,['移走燃料','减少供氧','带走热量'][i])}
    </g>)}{text(192,170,'改变哪一项，取决于具体情境')}
  </>,
  'fire-controls': <>
    {row([['组别','可燃物','温度','供氧','观察'],['甲','同种','足够','充足','燃烧'],['乙','同种','足够','不足','不维持'],['丙','同种','不足','充足','不点燃']],
      [42,75,71,71,77],26,34)}
  </>,
  'fuel-chain': <>
    {ink('M23 109l24-37 12 9 21-26 27 54z','fig-fill')}
    {colorBox(47,90,23,20,'mineral')}{arrow(110,93,146,93)}
    {ink('M153 105V68h35v20h42v17zM165 68V48h13v20','fig-fill')}
    {arrow(234,93,272,93)}{flame(315,107)}
    {text(66,141,'自然资源')}{text(190,141,'分离或加工')}{text(316,141,'燃料利用')}
    {text(192,170,'燃料燃烧时会有产物和能量转移')}
  </>,
  'metal-properties': <>
    {text(97,23,'导电性 · 铜芯导线')}{text(284,23,'导热性 · 金属锅')}
    {ink('M28 60H154','fig-accent')}
    <path d="M31 51H96V69H31a9 9 0 0 1 0-18Z" className="chem-blue"/>
    {[55,60,65].map((y,i)=><path key={y} d={'M97 '+y+'h30l31 '+(i-1)*7} stroke="#bd6e35" strokeWidth="3"/>)}
    {ink('M244 40v26q0 8 9 8h59q9 0 9-8V40Z','fig-fill')}
    {ink('M245 46h-13v7h13m77-7h13v7h-13')}
    {[264,282,300].map(x=><g key={x}>{arrow(x,91,x,64,'fig-second')}</g>)}
    {box(34,108,23,29,'fig-shade')}{arrow(65,122,97,122)}
    {ink('M104 124h62l-9-5h-61Z','fig-fill')}
    {[244,302].map((x,i)=><g key={x}>
      {box(x,101,37,28,i?'fig-shade':'fig-fill')}{text(x+18,120,i?'铜':'铝')}
      {text(x+18,146,i?'8.9 g':'2.7 g')}
    </g>)}
    {text(94,168,'延展性 · 压成薄片')}{text(283,168,'各取 1 cm³ 比质量')}
  </>,
  'alloy-lattice': <>
    {[24,225].map((x,j)=><g key={x}>{box(x,41,133,98)}
      {Array.from({length:16},(_,i)=><g key={i}>
        {atom(x+19+i%4*31,58+Math.floor(i/4)*21,j&&[2,7,9,14].includes(i)?7:9,j&&[2,7,9,14].includes(i)?'gold':'mineral')}
      </g>)}{text(x+65,162,j?'加入其他元素':'一种金属原子')}</g>)}
    {arrow(165,90,217,90)}
  </>,
  'activity-scale': <>
    {arrow(37,55,348,55)}{text(75,37,'常见活动性较强')}{text(296,37,'较弱')}
    {['Mg','Al','Zn','Fe','H','Cu','Ag'].map((el,i)=><g key={el}>
      {i===4?atom(48+i*48,93,18,'gold',el):atom(48+i*48,93,17,i<4?'green':'water',el)}</g>)}
    {text(119,140,'氢前金属中的许多可与')}{text(119,160,'适当稀酸放出氢气')}
    {text(286,140,'Cu、Ag 通常不能')}{text(286,160,'这样放氢')}
  </>,
  'displacement-particles': <>
    {cup(31,35,126,104,.79,'water')}{cup(225,35,127,104,.79,'green')}
    {colorBox(48,53,20,72,'mineral')}{colorBox(243,53,20,72,'mineral')}
    {[84,105,126].map((x,i)=><g key={x}>{atom(x,80+i%2*20,10,'blue','Cu²⁺')}{atom(x+198,84+i%2*20,10,'green','Fe²⁺')}</g>)}
    {[0,1,2].map(i=><g key={i}>{atom(265,72+i*18,5,'gold')}</g>)}
    {arrow(165,88,216,88)}
    {text(94,162,'铁片放入硫酸铜溶液')}{text(291,162,'铜析出，亚铁离子入水')}
  </>,
  'iron-ledger': <>
    {colorBox(40,57,300,25,'mineral')}{text(190,74,'矿样 100 g')}
    {colorBox(40,91,240,25,'red')}{text(160,108,'氧化铁 80 g')}
    {colorBox(40,125,168,25,'gold')}{text(124,142,'其中铁 56 g')}
    {text(192,176,'例：氧化铁中铁元素的质量分数为 70%')}
  </>,
  'rust-trials': <>
    {[65,193,320].map((x,i)=><g key={x}>{rustTrial(x,i)}
      {text(x,166,['干燥空气','隔绝空气的水','潮湿空气'][i])}</g>)}
    {text(65,31,'少水')}{text(192,31,'少可用氧')}{text(321,31,'水和氧')}
  </>,
}
