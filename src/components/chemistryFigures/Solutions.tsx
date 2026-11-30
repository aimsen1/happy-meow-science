import type { ReactNode } from 'react'
import { arrow, atom, box, colorBox, cup, flask, ink, row, text, water } from './shared'

const saltLattice = (x:number,y:number) => Array.from({length:6},(_,i)=><g key={i}>
  {atom(x+i%3*14,y+Math.floor(i/3)*14,7,i%2?'green':'blue',i%2?'−':'+')}
</g>)
const sugar = (x:number,y:number) => <g>
  {atom(x-5,y,5,'gold')}{atom(x+4,y,5,'gold')}{atom(x,y+7,5,'gold')}
</g>
function tube(x:number,y:number,tone:'blue'|'red'|'green'|'mineral'|'water') {
  return <g transform={'translate('+x+' '+y+')'}>{ink('M-15 0h30m-27 0v62a12 12 0 0 0 24 0V0','fig-fill')}
    <path d="M-10 41h20v21a10 10 0 0 1-20 0z" className={'chem-shape chem-'+tone}/></g>
}
const colorChips=['#ab475d','#b06954','#b48148','#b79e47','#8f9f5b','#659366','#4a8877','#478491','#4d779d','#656fa7','#866aa4','#993e87','#86316a','#742a56']
const plus = (x:number,y:number) => atom(x,y,12,'red','H⁺')
const oh = (x:number,y:number) => atom(x,y,12,'blue','OH⁻')
const sodium = (x:number,y:number) => atom(x,y,11,'gold','Na⁺')
const chloride = (x:number,y:number) => atom(x,y,11,'green','Cl⁻')

export const solutionChemistryFigures: Record<string,ReactNode> = {
  dissolving: <>
    {text(48,41,'食盐')}{text(48,110,'蔗糖')}{saltLattice(112,23)}
    {sugar(112,96)}{sugar(133,96)}{sugar(154,96)}
    {arrow(172,39,215,39)}{arrow(172,113,215,113)}
    {cup(233,15,128,47,.72)}{cup(233,84,128,47,.72)}
    {[249,272,293,311,331,350].map((x,i)=><g key={x}>{atom(x,39+i%2*11,6,i%2?'green':'blue',i%2?'−':'+')}</g>)}
    {sugar(254,110)}{sugar(292,107)}{sugar(333,115)}
    {text(153,157,'固体原有的粒子')}{text(295,157,'粒子在水中分开')}
    {text(192,177,'水分子背景简化为浅蓝色')}
  </>,
  emulsion: <>
    {[26,152,280].map((x,i)=><g key={x}>{cup(x,39,79,90,.76)}
      {i===0?colorBox(x+1,61,77,19,'gold'):[[12,83],[29,94],[51,71],[61,111],[22,115],[65,82]].map(([a,b],j)=>
        <g key={j}>{atom(x+a,b,i===1?5+j%3:4,'gold')}</g>)}
      {text(x+39,151,['油水分层','搅动后小油滴','乳化剂帮助分散'][i])}</g>)}
    {arrow(113,87,146,87)}{arrow(238,87,274,87)}
  </>,
  saturation: <>
    {[32,156,279].map((x,i)=><g key={x}>{cup(x,43,75,90,.63)}
      {Array.from({length:i?6:3},(_,j)=><g key={j}>{atom(x+12+j%3*24,94+Math.floor(j/3)*20,3.2,'blue')}</g>)}
      {i===2&&colorBox(x+3,122,68,10,'mineral')}
      {text(x+38,155,['还能继续溶','达到上限','杯底有剩余'][i])}</g>)}
    {arrow(118,90,145,90)}{arrow(242,90,269,90)}{text(192,173,'每次比较都在相同温度、相同水量下')}
  </>,
  'solubility-plot': <>
    {arrow(58,141,341,141)}{arrow(58,141,58,18)}
    {ink('M58 119Q163 110 220 75T306 40','fig-accent')}{ink('M58 103Q181 99 306 83','fig-second')}
    {ink('M220 141V75H58','fig-dash')}{atom(220,75,4,'green')}
    {text(308,35,'甲')}{text(309,75,'乙')}{text(129,20,'溶解度 / g')}
    {[0,20,40,60].map((n,i)=><g key={n}>{ink('M'+(58+81*i)+' 141v5')}{text(58+81*i,163,String(n))}</g>)}
    {[10,20,30,40,50].map((n,i)=><g key={n}>{ink('M53 '+(119-22*i)+'h5')}{text(40,124-22*i,String(n))}</g>)}
    {text(338,178,'温度 / ℃')}
  </>,
  'concentration-cups': <>
    {colorBox(37,55,310,46,'water')}{colorBox(37,55,31,46,'gold')}
    {text(52,84,'盐')}{text(203,84,'90 g 水')}
    {ink('M37 49v-12h31v12m-31 62v14h310v-14','fig-accent')}
    {text(84,27,'10 g 已溶盐')}{text(192,148,'分母为 100 g 溶液，质量分数为 10%')}
  </>,
  'mix-ledger': <>
    {row([['样品','溶质','溶液质量'],['甲 10%','4 g','40 g'],['乙 5%','3 g','60 g'],['混合后','7 g','100 g']],[105,95,129],23,34)}
    {text(192,178,'混合后溶质质量分数 7%')}
  </>,
  'solution-prep': <>
    {ink('M36 105h61M65 105V67m-26 1h55m-55 0-16 25h32L39 68m55 0-16 25h32L94 68','fig-accent')}
    {box(29,79,19,12)}
    {ink('M129 53h20m-18 0v57h16V53m-24 57h35','fig-accent')}{colorBox(133,82,12,26,'water')}
    {cup(194,60,57,51,.62)}{ink('M213 49l19 50','fig-accent')}
    {flask(316,42)}{box(297,89,38,16)}{text(316,101,'5%')}
    {text(66,151,'称量盐')}{text(139,151,'量水')}{text(222,151,'溶解')}{text(316,151,'贴标签')}
    {text(192,174,'先计算两种物质的实际用量')}
  </>,
  'concentration-error': <>
    {row([['情形','实际溶质','实际溶液','结果'],['计划','5 g','100 g','5%'],['盐少 1 g','4 g','99 g','约 4.04%'],['多 5 g 水','5 g','105 g','约 4.76%']],[94,80,82,94],28,32)}
    {text(192,177,'重算实际分子与实际分母')}
  </>,
  'acid-base-particles': <>
    {cup(35,35,126,100,.79)}{cup(226,35,126,100,.79)}
    {plus(62,75)}{chloride(103,66)}{plus(129,99)}{chloride(77,112)}
    {sodium(253,72)}{oh(299,68)}{sodium(320,108)}{oh(265,110)}
    {text(98,159,'盐酸：H⁺、Cl⁻')}{text(293,159,'NaOH 溶液：Na⁺、OH⁻')}
  </>,
  'indicator-table': <>
    {row([['指示剂','酸性','近中性','常见碱性'],['紫色石蕊','红','紫','蓝'],['酚酞','无色','无色','粉红或红']],[107,59,63,116],41,35)}
    {colorBox(148,105,19,5,'red')}{colorBox(212,105,19,5,'purple')}{colorBox(278,105,17,5,'blue')}{colorBox(277,139,17,5,'red')}
    {text(192,174,'弱碱性样品可能不足以使酚酞显色')}
  </>,
  'neutralization-particles': <>
    {box(25,50,132,85)}{box(225,50,134,85)}
    {plus(53,75)}{chloride(56,108)}{oh(116,75)}{sodium(119,108)}
    {arrow(168,90,214,90)}{water(291,73,1.3)}{chloride(251,109)}{sodium(332,109)}
    {text(90,163,'盐酸 + 氢氧化钠')}{text(293,163,'水与保留的钠、氯离子')}
  </>,
  'ph-plot': <>
    {arrow(56,146,345,146)}{arrow(56,146,56,25)}
    {ink('M63 40C152 42 173 45 184 60c16 23 8 48 40 65 27 14 67 12 104 14','fig-accent')}
    {ink('M56 83h284','fig-dash')}{text(37,88,'7')}
    {text(37,31,'pH')}{text(265,170,'加入盐酸的体积')}
    {text(106,64,'碱过量')}{text(274,105,'酸过量')}
  </>,
  'acid-base-reactions': <>
    {[66,193,315].map((x,i)=><g key={x}>{tube(x,50,i===0?'red':i===1?'mineral':'water')}
      {i===1 && colorBox(x-8,109,16,6,'mineral')}
      {text(x,147,['指示剂变色','石灰水混浊','pH 改变'][i])}</g>)}
    {text(192,26,'用不同现象回答不同的实验问题')}
  </>,
  'ph-scale': <>
    {colorChips.map((color,i)=><g key={color}>
      <rect x={11+i*26} y="55" width="24" height="44" rx="2" fill={color}/>
      {text(23+i*26,119,String(i+1))}
    </g>)}
    {arrow(179,156,179,124)}{text(179,176,'7 为常温中性参考')}
    {text(81,35,'酸性')}{text(298,35,'碱性')}
  </>,
  'ph-test-paper': <>
    {ink('M68 37l32 36m-27-41 38 39-9 10-40-37z','fig-fill')}
    {atom(109,94,5,'water')}{colorBox(77,108,76,14,'gold')}
    {arrow(162,107,211,107)}
    {colorChips.slice(1,10).map((color,i)=><rect x={226+i%3*38} y={52+Math.floor(i/3)*23} width="32" height="20" fill={color} key={color}/>)}
    {text(109,151,'干燥试纸上点样')}{text(282,151,'与配套色卡比色')}
  </>,
}
