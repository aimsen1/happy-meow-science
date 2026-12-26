import type { ReactNode } from 'react'
import { arrow, atom, box, colorBox, cup, flask, ink, row, text, water } from './shared'

export const waterAndEquationFigures: Record<string,ReactNode> = {
  'fresh-water': <>
    {colorBox(38,45,308,34,'blue')}{colorBox(338,45,8,34,'green')}
    {text(152,68,'全球水量中大部分为咸水')}{arrow(341,83,280,106)}
    {colorBox(91,111,202,34,'green')}{colorBox(280,111,13,34,'gold')}
    {text(179,132,'放大淡水部分')}{text(194,171,'末端色块示意较易取用部分，非精确比例')}
  </>,
  'water-supply': <>
    <path d="M32 105l44-63 26 30 21-17 37 50z" className="chem-shape chem-green"/>
    {ink('M81 74q-19 24 11 39','fig-accent')}{arrow(149,89,178,89)}
    {cup(182,52,64,64,.46)}{ink('M191 75h45m-40 8h36','fig-dash')}{arrow(252,89,277,89)}
    {ink('M289 58h42v14h-27v12h-16V58m11-12v12m-10-12h20','fig-accent')}
    {atom(298,98,4,'water')}{atom(298,110,3,'water')}
    {text(93,152,'水源保护')}{text(212,152,'检测与处理')}{text(311,152,'分用途供给')}
  </>,
  'filter-section': <>
    {ink('M109 40H259L191 109V140H179V109Z','fig-fill')}
    <path d="M120 48H248L185 108Z" className="chem-shape chem-gold"/>
    <path d="M140 65H229L185 104Z" className="chem-shape chem-water"/>
    {ink('M82 14L150 74','fig-accent')}
    {atom(176,82,4,'mineral')}{atom(190,87,4,'mineral')}{atom(202,73,4,'mineral')}
    {text(60,51,'玻璃棒')}{arrow(78,43,106,36)}
    {text(308,25,'纸边低于漏斗口')}{arrow(282,30,246,48)}
    {text(309,85,'液面低于纸边')}{arrow(264,79,226,65)}
    {cup(179,120,95,55,.29)}{ink('M183 140v20','fig-accent')}
    {text(85,128,'漏斗下端靠杯壁')}{arrow(138,135,178,135)}
    {text(320,161,'滤液')}{arrow(299,159,260,165)}
  </>,
  distillation: <>
    {flask(81,69)}{colorBox(55,137,52,4,'mineral')}
    {ink('M81 70V42h74l140 49v18','fig-accent')}{arrow(119,42,151,42)}
    <path d="M161 34l125 43-8 20-125-43z" className="chem-shape chem-water"/>
    {ink('M148 43l134 46m-96-47 6-15m54 56-5 16','fig-accent')}
    {arrow(170,51,262,83)}{cup(267,119,65,30,.35)}
    {atom(295,115,4,'water')}{text(152,22,'水蒸气')}{text(249,32,'冷凝管')}
    {text(81,167,'原盐水和盐')}{text(301,167,'冷凝液')}
  </>,
  'electrolysis-cell': <>
    {cup(63,111,258,43,.73)}
    {[108,236].map((x,i)=><g key={x}>
      {ink('M'+x+' 143V38h42v105','fig-fill')}
      {colorBox(x+1,i?72:105,40,i?71:38,'water')}
      {text(x+21,i?60:77,i?'O₂':'H₂')}
      {ink('M'+(x+21)+' 154v-24','fig-accent')}
      {[0,1,2].map(k=><circle key={k} cx={x+16+k%2*9} cy={121-k*(i?17:6)} r="2.5" className="fig-open"/>)}
    </g>)}
    {ink('M129 154v13h50m27 0h51v-13m-78 6v14m27-21v28')}
    {text(163,180,'−')}{text(222,180,'+')}{text(129,24,'负极 · 氢气')}{text(257,24,'正极 · 氧气')}
    {text(192,83,'2∶1')}{text(192,102,'体积比')}
  </>,
  'substance-tree': <>
    {box(137,23,110,30)}{text(192,43,'物质')}{ink('M192 53v18M90 71h204M90 71v15m204-15v15')}
    {box(30,86,120,29)}{box(234,86,120,29,'fig-shade')}
    {text(90,105,'混合物 · 空气')}{text(294,105,'纯净物')}
    {ink('M294 115v13m-73 0h111m-111 0v12m111-12v12')}
    {box(160,140,121,29)}{box(287,140,92,29)}
    {text(221,159,'单质 · 氧气')}{text(332,159,'化合物 · 水')}
  </>,
  'formula-parts': <>
    {box(82,52,221,66)}
    <text x="192" y="94" style={{fontSize:31,fontWeight:700}}>2 Ca(OH)₂</text>
    {arrow(83,35,127,73)}{text(59,29,'系数：2 份')}
    {arrow(294,132,258,99)}{text(277,152,'下标 2：括号内各乘 2')}
    {text(115,159,'总计 Ca 2、O 4、H 4')}
  </>,
  'valence-charge': <>
    {atom(81,67,28,'blue','Ca²⁺')}{atom(171,67,23,'green','Cl⁻')}{atom(262,67,23,'green','Cl⁻')}
    {text(124,72,'＋')}{text(218,72,'＋')}{text(337,72,'= 0')}
    {text(81,117,'+2')}{text(171,117,'−1')}{text(262,117,'−1')}
    {text(192,161,'Ca : Cl = 1 : 2，写 CaCl₂')}
  </>,
  'mass-parts': <>
    {colorBox(38,72,84,46,'gold')}{colorBox(122,72,224,46,'red')}
    {text(80,101,'C · 12')}{text(233,101,'2 个 O · 32')}
    {ink('M38 127v12h308v-12','fig-accent')}{text(192,163,'相对分子质量 12 + 32 = 44')}
    {text(192,40,'以 CO₂ 为例')}
  </>,
  'weighing-boundary': <>
    {[100,287].map((x,i)=><g key={x}>{box(x-67,125,134,20)}
      {cup(x-37,64,74,59,.43)}{ink('M'+(x-51)+' 62v84h102V62','fig-dash')}
      {[0,1,2].map(n=><g key={n}>{atom(x-14+n*14,90-n%2*10,4,'blue')}</g>)}
      {i===0?ink('M'+(x-43)+' 61h86','fig-second'):arrow(x+5,86,x+18,43)}
      {text(x,168,i?'气体离开秤盘上的体系':'气体保持在封闭体系内')}</g>)}
  </>,
  'reaction-notation': <>
    {colorBox(24,56,136,57,'water')}{colorBox(230,56,128,57,'green')}
    <text x="90" y="92" style={{fontSize:19}}>2H₂ + O₂</text>
    <text x="294" y="92" style={{fontSize:19}}>2H₂O</text>
    {arrow(168,86,224,86)}{text(194,63,'点燃')}
    {text(93,146,'反应物')}{text(294,146,'生成物')}{text(192,172,'化学计量数 2 : 1 : 2')}
  </>,
  'balance-atoms': <>
    <text x="192" y="42" style={{fontSize:21}}>4Al + 3O₂ → 2Al₂O₃</text>
    {row([['元素','反应物原子数','生成物原子数'],['Al','4','2 × 2 = 4'],['O','3 × 2 = 6','2 × 3 = 6']],[63,131,131],62,32)}
    {text(192,176,'只改化学式前的系数')}
  </>,
  'ratio-ledger': <>
    {text(192,32,'CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂')}
    {row([['对应物质','CaCO₃','CO₂'],['计量质量','100','44'],['本题质量','25 g','x g']],[120,98,98],49,32)}
    {text(192,170,'同列对应同物质，25 : x = 100 : 44')}
  </>,
  'limiting-reactant': <>
    {text(83,22,'起始粒子')}{text(300,22,'反应结束')}
    {box(14,33,143,94)}{box(227,33,143,94)}
    {[49,113,49,263].map((x,i)=><g key={i}>
      {atom(x-8,i<2?58:102,8,'water')}{atom(x+8,i<2?58:102,8,'water')}
    </g>)}
    {atom(103,102,10,'red')}{atom(123,102,10,'red')}
    {water(259,57,1.5)}{water(331,57,1.5)}
    {ink('M25 86H73V118H25ZM239 86H287V118H239Z','fig-dash')}
    {text(328,107,'余下 H₂')}{arrow(165,82,217,82)}{text(192,65,'点燃')}
    {text(86,149,'3 H₂ 和 1 O₂')}{text(297,149,'2 H₂O 和 1 H₂')}
    {text(192,174,'氧气先用完 · 虚线框内是剩余的氢气')}
  </>,
}
