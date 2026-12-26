import type { ReactNode } from 'react'
import { arrow, atom, box, colorBox, cup, flask, ink, row, text, water } from './shared'
const tube = (x: number,y: number) => <g transform={'translate('+x+' '+y+')'}>
  {ink('M-12 0h24M-9 0v59a9 9 0 0 0 18 0V0','fig-fill')}{colorBox(-8,44,16,13,'water')}
</g>
const group = (x: number,y: number,kind: 'H₂' | 'O₂') => {
  const tone = kind === 'H₂' ? 'water' : 'red'
  return <g>{ink('M'+(x-7)+' '+y+'h14')}{atom(x-7,y,7,tone)}{atom(x+7,y,7,tone)}</g>
}
export const reactionParticles = <>
  {box(15,32,145,102)}{box(224,32,145,102)}
  {group(48,64,'H₂')}{group(116,64,'H₂')}{group(82,103,'O₂')}
  {arrow(167,83,217,83)}{water(269,78,1.45)}{water(326,93,1.45)}
  {text(85,157,'2 H₂ + O₂')}{text(297,157,'2 H₂O')}
  {atom(126,173,4,'water')}{text(156,178,'氢原子')}{atom(222,173,4,'red')}{text(252,178,'氧原子')}
</>
const stand = (x: number,y: number) => ink('M'+x+' '+y+'v90m-22 0h44','fig-accent')
const airLegend = <>{colorBox(28,153,15,13,'green')}{text(82,165,'氮气 78%')}{colorBox(147,153,15,13,'blue')}{text(201,165,'氧气 21%')}{colorBox(260,153,15,13,'gold')}{text(327,165,'其他约 1%')}</>

export const foundingChemistryFigures: Record<string,ReactNode> = {
  'change-particles': <>
    {text(57,43,'状态变化')}{text(57,116,'化学变化')}{box(112,15,88,53)}{box(268,15,88,53)}
    {water(130,36,.75)}{water(153,36,.75)}{water(176,36,.75)}
    {water(282,38,.75)}{water(311,29,.75)}{water(340,43,.75)}
    {arrow(206,42,260,42)}{text(156,85,'冰中的水')}{text(312,85,'液态水')}
    {box(112,97,88,54)}{box(268,97,88,54)}
    {group(137,114,'H₂')}{group(175,114,'H₂')}{group(153,137,'O₂')}
    {arrow(206,123,260,123)}{water(290,123,.95)}{water(333,123,.95)}
    {text(154,172,'氢气与氧气')}{text(312,172,'生成水')}
  </>,
  'experiment-controls': <>
    {cup(45,40,97,79,.6)}{cup(242,40,97,79,.6)}
    {ink('M75 28l35 67','fig-accent')}{ink('M59 72q40-23 68 1','fig-second')}
    {ink('M124 63l4 10-10-1','fig-second')}
    {[0,1,2,3].map(i=><g key={i}>{atom(61+19*i,111,4,'gold')}{atom(259+20*i,111,4,'gold')}</g>)}
    {text(94,143,'甲：搅拌')}{text(290,143,'乙：静置')}{text(192,169,'糖量、水量、初温与颗粒大小一样')}
  </>,
  'candle-zones': <>
    {box(156,87,69,69)}<ellipse cx="190" cy="88" rx="34" ry="10" className="chem-shape chem-water"/>
    {ink('M190 91V58','fig-accent')}
    <path d="M190 80c-29-4-23-25-11-42 4-7 10-18 10-27 15 17 30 43 20 58-5 8-11 11-19 11z" className="chem-shape chem-gold"/>
    <path d="M190 80c-10-5-10-16-1-31 9 11 16 26 1 31z" className="chem-shape chem-red"/>
    {arrow(98,48,170,51)}{text(69,42,'火焰')}{arrow(302,94,231,88)}{text(319,80,'熔化的蜡')}
    {arrow(307,136,230,129)}{text(322,122,'固态蜡柱')}{text(192,178,'燃烧发生在有可燃蒸气和氧气的区域')}
  </>,
  tools: <>
    {tube(55,47)}{text(55,135,'试管')}{text(55,157,'少量反应')}
    {cup(108,53,66,61,.5)}{ink('M108 53l-9-5m64 20h10m-10 10h10m-10 10h10')}
    {text(141,135,'烧杯')}{text(141,157,'溶解搅拌')}
    {ink('M218 40h30m-28 0v65h26V40m-13 65v10m-22 0h44','fig-fill')}
    {colorBox(221,72,24,31,'water')}{ink('M234 54h12m-7 9h7m-12 9h12m-7 9h7m-12 9h12')}
    {text(233,135,'量筒')}{text(233,157,'量液体')}
    {atom(320,44,11,'green')}{ink('M314 54h12v32l-5 9h-2l-5-9z','fig-fill')}{atom(320,107,3,'blue')}
    {text(320,135,'滴管')}{text(320,157,'逐滴加液')}
  </>,
  'air-grid': <>
    {Array.from({length:100},(_,i)=><g key={i}>{colorBox(32+i%20*16,28+Math.floor(i/20)*19,13,16,i<78?'green':i<99?'blue':'gold')}</g>)}
    {airLegend}
  </>,
  'oxygen-volume': <>
    {text(108,25,'原有干空气')}{text(274,25,'适宜条件耗氧后')}
    {box(56,38,103,111)}{box(226,38,103,111)}
    {colorBox(58,41,99,105,'green')}{colorBox(58,41,99,23,'blue')}{colorBox(228,64,99,82,'green')}
    {ink('M56 64h274','fig-dash')}{arrow(174,91,213,91)}
    {text(109,174,'约 100 份')}{text(278,174,'约 79 份')}
  </>,
  'oxygen-reactions': <>
    {row([['可燃物','可见现象','常见产物'],['木炭','发出白光','二氧化碳'],['硫','蓝紫色火焰','二氧化硫'],['铁丝','火星四射','四氧化三铁']],[80,115,129],32,32)}
    {text(192,175,'各现象对应教材描述的富氧条件')}
  </>,
  'gas-apparatus': <>
    {text(94,24,'固体与液体')}{text(292,24,'固体受热')}
    {flask(80,65,'water')}
    {colorBox(54,132,51,6,'mineral')}{colorBox(68,58,24,11,'mineral')}
    {ink('M80 78V41H151V91','fig-accent')}{arrow(151,83,151,100)}
    {text(151,119,'导气')}
    {stand(230,40)}
    {ink('M230 58L279 71','fig-accent')}
    <g transform="translate(262 83) rotate(-14)">
      {ink('M0 -13H83a13 13 0 0 1 0 26H0Z','fig-fill')}
      {colorBox(-3,-13,12,26,'mineral')}
      {ink('M20 -16v32m6-32v32','fig-second')}
      <path d="M55 10l10-6 16-2 9 6-7 3H55Z" className="chem-mineral"/>
      {ink('M14 0H-17','fig-accent')}
    </g>
    {ink('M246 87V107H208','fig-accent')}{arrow(219,107,202,107)}
    {ink('M310 140l8-22h20l8 22z','fig-fill')}{colorBox(320,112,16,7,'mineral')}
    <path d="M328 112Q313 106 328 78Q331 93 337 99Q342 110 328 112" className="chem-gold"/>
    <path d="M328 111q-7 -4 1 -13q8 10 -1 13" fill="#df7e36" stroke="none"/>
    {text(90,165,'常温 · 瓶内导管露出液面')}{text(286,165,'加热 · 试管口略向下')}
  </>,
  'gas-collection': <>
    {cup(30,100,134,42,.76)}{ink('M68 126V37h56v89','fig-fill')}{colorBox(70,79,52,45,'water')}
    {ink('M37 63v66h60v-22','fig-accent')}{arrow(97,121,97,102)}
    {[0,1,2].map(i=><g key={i}>{atom(97+i%2*7,91-i*11,3,'blue')}</g>)}
    {cup(242,45,99,97,.62,'green')}{ink('M235 21h54v99','fig-accent')}
    {arrow(289,83,289,124)}{arrow(315,76,315,32,'fig-second')}
    {text(96,164,'排水收集')}{text(294,164,'向上排空气')}
    {text(125,27,'气体')}{text(310,22,'空气')}
  </>,
  'oxygen-sample': <>
    {[50,224].map((x,i)=><g key={x}>{box(x,42,112,82)}
      {ink('M'+(x-14)+' 96l73-20','fig-second')}{atom(x+59,75,4,'red')}
      {i===1 && <path d={'M'+(x+59)+' 79q-18-12 3-34 0 15 8 18 3 11-11 16z'} className="chem-shape chem-gold"/>}
      {text(x+56,150,i?'富氧样品：复燃':'普通空气：火星渐暗')}</g>)}
  </>,
  'matter-particles': <>
    {[18,141,264].map(x=><g key={x}>{box(x,45,102,96)}</g>)}
    {water(45,70)}{water(80,86)}{water(52,113)}
    {Array.from({length:9},(_,i)=><g key={i}>{atom(159+i%3*30,62+Math.floor(i/3)*28,8,'mineral')}</g>)}
    {Array.from({length:12},(_,i)=>{
      const negative = (i + Math.floor(i/4)) % 2 === 1
      return <g key={i}>{atom(278+i%4*23,62+Math.floor(i/4)*28,10,negative?'green':'blue',negative?'−':'+')}</g>
    })}
    {text(69,167,'水分子')}{text(192,167,'铜原子')}{text(315,167,'食盐中的离子')}
  </>,
  compression: <>
    {box(33,30,118,102)}{box(245,51,108,61)}
    {[[54,52],[114,61],[69,83],[127,108],[54,112],[96,101]].map(([x,y],i)=><g key={i}>{atom(x,y,6,'blue')}{atom(263+i%3*36,68+Math.floor(i/3)*27,6,'blue')}</g>)}
    {arrow(159,83,234,83)}{text(91,160,'压缩前：6 个粒子')}{text(299,160,'压缩后：仍是 6 个')}
  </>,
  'reaction-particles': reactionParticles,
  'atom-scale': <>
    <ellipse cx="139" cy="93" rx="116" ry="65" className="fig-dash"/>
    {atom(139,90,16,'gold')}{atom(79,54,5,'blue')}{atom(215,56,5,'blue')}
    {ink('M151 80l98-36m-98 58 98 38','fig-dash')}
    <circle cx="291" cy="93" r="52" className="fig-fill"/>
    {atom(276,78,12,'red','+')}
    {atom(303,79,12,'mineral','0')}
    {atom(276,104,12,'mineral','0')}
    {atom(303,104,12,'red','+')}
    {text(78,35,'核外电子区')}{text(293,166,'核内质子 +、中子 0')}
  </>,
  'ion-transfer': <>
    {atom(78,71,29,'blue','Na')}{atom(305,72,29,'green','Cl')}
    {atom(122,63,8,'gold','−')}{arrow(134,64,270,64)}
    {text(192,44,'转移 1 个电子')}{arrow(78,108,78,128)}{arrow(305,108,305,128)}
    {text(78,149,'Na⁺ · 10 个电子')}{text(305,149,'Cl⁻ · 18 个电子')}
    {text(190,176,'钠仍有 11 个质子，氯仍有 17 个质子')}
  </>,
  'symbol-meaning': <>
    {[24,147,270].map((x,i)=><g key={x}>{box(x,35,92,109)}
      {text(x+46,58,['2O','O₂','2O₂'][i])}
      {i===0?<>{atom(x+29,95,9,'red')}{atom(x+64,95,9,'red')}</>:group(x+46,88,'O₂')}
      {i===2&&group(x+46,117,'O₂')}
      {text(x+46,167,['2 个氧原子','1 个氧分子','2 个氧分子'][i])}</g>)}
  </>,
  'periodic-grid': <>
    {[
      ['H','','','','','','','He'],
      ['Li','Be','B','C','N','O','F','Ne'],
      ['Na','Mg','Al','Si','P','S','Cl','Ar'],
    ].map((items,i)=><g key={i}>{items.map((item,j)=><g key={j}>{box(44+j*38,42+i*33,36,31,!item?'fig-dash':item==='Na'?'chem-shape chem-gold':'fig-fill')}{text(62+j*38,63+i*33,item)}</g>)}
      {text(29,63+i*33,String(i+1))}</g>)}
    {text(62,31,'第 1 族')}{text(190,167,'H、Li、Na 同列，Na 位于第 3 周期')}
  </>,
}
