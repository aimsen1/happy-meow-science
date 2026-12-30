import { ChemEvidence } from './ChemEvidence'
import { useState, type ReactNode } from 'react'
import type { Reasoning } from '../data/reasoning'

const blue='#155b91',red='#ab421b',teal='#09675d',ink='#223b50'
function mark(x:number,y:number,t:string,color=ink){
  return <text x={x} y={y} textAnchor="middle" fill={color} stroke="#f7fcfd" strokeWidth="3" paintOrder="stroke">{t}</text>
}
function path(d:string,color=ink,dash=false){
  return <path d={d} stroke={color} strokeWidth="2.4" fill="none" strokeLinejoin="round" strokeDasharray={dash?'5 4':undefined}/>
}
function pic(label:string,base:ReactNode,emphasis:ReactNode,note:string){
  return {label,base,emphasis,note}
}
const seq=(n:number)=>Array.from({length:n},(_,i)=>i)
function wave(n:number,y:number,h:number){
  return <polyline points={seq(481).map(i=>(38+i*.55)+','+(y-h*Math.sin(i*n*Math.PI/240))).join(' ')}
    stroke={blue} fill="none" strokeWidth="2"/>
}
function figure(item:Reasoning){
  if(item.subject==='math')switch(item.number){
    case '1.2':return pic('数轴上 A 在 −5，B 在 3',<>
      {path('M12 90H307l-8 -5m8 5l-8 5')}
      {seq(11).map(i=><g key={i}>{path('M'+(30+26*i)+' 90v-6')}{mark(30+26*i,115,String(i-6))}</g>)}
      {mark(56,56,'A')}{mark(264,56,'B')}
    </>,<>{path('M56 83v-15h208v15',teal)}{path('M160 69v21',red,true)}{mark(160,51,'C',red)}</>,'比较左右两段各跨过几个单位格。')
    case '12.2':return pic('等腰三角形 ABC 及底边中线 AD',<>
      {path('M160 25L39 146H281Z M160 25V146')}
      {mark(160,18,'A')}{mark(25,154,'B')}{mark(294,154,'C')}{mark(160,165,'D')}
    </>,<>{path('M91 81l11 11M218 92l11-11',blue)}
      {path('M97 139v14M103 139v14M217 139v14M223 139v14',red)}
      {path('M160 25V146',teal)}</>,'相同刻痕表示等长。绿色线段是两三角形的公共边。')
    case '17.2':return pic('三角形 ABC 中 AB 为 9，AC 为 12，BC 为 15',<>
      {path('M81 142V25L237 142Z')}{mark(66,155,'A')}{mark(72,19,'B')}{mark(252,154,'C')}
      {mark(63,88,'9')}{mark(159,163,'12')}{mark(175,77,'15')}
    </>,<>{path('M81 25L237 142',red)}{mark(94,131,'?',red)}</>,'先找最长边所对的角。不能凭图形看起来像直角就下结论。')
    case '18.1':return pic('四边形 ABCD 中 AC、BD 相交于 O',<>
      {path('M81 28H278L239 142H42Z M81 28L239 142M42 142L278 28')}
      {mark(72,23,'A')}{mark(292,27,'B')}{mark(248,157,'C')}{mark(29,156,'D')}{mark(159,76,'O')}
    </>,<>{path('M81 28L239 142',red)}{path('M42 142L278 28',blue)}
      {path('M115 63l10-13M194 120l10-13 M214 51l6 12M221 48l6 12M96 108l6 12M103 105l6 12',teal)}</>,'红线的两半相等，蓝线的两半相等。两条线不必一样长。')
    case '24.2':return pic('圆心 O，点 A 在圆上，P 在圆外，连接 OA、OP、AP',<>
      <circle cx="88" cy="96" r="65" stroke={blue} strokeWidth="2.5" fill="none"/>
      {path('M88 96V31H244Z')}
      {mark(80,114,'O')}{mark(88,22,'A')}{mark(258,36,'P')}
      {mark(75,68,'5')}{mark(173,22,'12')}{mark(181,76,'13')}
    </>,<>{path('M88 96V31H244',teal)}{mark(101,51,'?',red)}</>,'先验算三条边，再判断 A 处的角。')
    case '27.2':return pic('三角形 ABC 内，D 在 AB 上，E 在 AC 上，DE 平行于 BC',<>
      {path('M160 23L40 149H280Z M80 107H240')}
      {mark(160,17,'A')}{mark(25,156,'B')}{mark(295,156,'C')}{mark(65,106,'D')}{mark(255,106,'E')}
      {mark(106,62,'4')}{mark(44,129,'2')}{mark(183,167,'9')}
    </>,<>{path('M80 107H240M40 149H280 M153 101l8 6-8 6M153 143l8 6-8 6',red)}
      {path('M160 23L40 149',teal)}</>,'比较两条红色线段时，先找出小三角形的 AD 和大三角形的 AB。')
  }
  if(item.subject==='physics')switch(item.number){
    case '2.2':return pic('相同时间内甲振幅大，乙周期数多',<>
      {path('M38 43H302M38 115H302','#adc4ca')}{mark(19,48,'甲')}{mark(19,120,'乙')}
      {wave(8,43,28)}{wave(12,115,18)}{mark(170,161,'记录时长均为 0.02 s')}
    </>,<>{path('M38 12V74M71 12V74M38 91V138M60 91V138',red,true)}</>,'红色虚线之间是各自的一个完整周期，横向宽度代表时间。')
    case '4.3':return pic('平面镜左边是物体，右边是它的虚像',<>
      {path('M160 12V148',blue)}{mark(160,165,'镜面')}
      {path('M40 113V47l-7 9m7-9l7 9',teal)}
      {path('M280 113V47l-7 9m7-9l7 9',teal,true)}
      {mark(40,32,'物')}{mark(280,32,'像')}{mark(100,135,'2 m')}{mark(223,135,'2 m')}
    </>,<>{path('M70 113V47l-7 9m7-9l7 9',red)}
      {path('M250 113V47l-7 9m7-9l7 9',red,true)}</>,'红色表示走近后的新位置。比较物与像各自的位移。')
    case '5.3':return pic('凸透镜的主光轴、焦点和焦内物体',<>
      {path('M8 96H312M160 15V152M100 90v12M220 90v12M40 90v12M280 90v12')}
      <ellipse cx="160" cy="84" rx="9" ry="69" fill="#bcdfe7" stroke={blue}/>
      {mark(40,120,'2F')}{mark(100,120,'F')}{mark(220,82,'F')}{mark(280,82,'2F')}
      {path('M112 96V78l-5 7m5-7l5 7',teal)}{mark(111,63,'物')}
    </>,<>{path('M112 78H160L310 123',red)}{path('M112 78L296 147',blue)}</>,'一条光线平行主光轴入射后经过另一侧焦点，另一条通过光心。观察出射方向。')
    case '15.5':return pic('电流表 0 到 3 A 分成 30 小格，指针指向第 8 格',<>
      {seq(31).map(i=><g key={i} transform={'rotate('+(i-15)*4+' 160 159)'}>
        {path('M160 25v'+(i%5?7:14))}</g>)}
      {mark(62,106,'0')}{mark(123,61,'1')}{mark(197,61,'2')}{mark(258,106,'3')}
      {mark(160,131,'A')}{path('M160 159L97 41',red)}
    </>,<>{mark(74,22,'第 8 格',red)}</>,'先看 0 到 1 A 有几个间隔，再看指针的位置。')
  }
}
export function ReasonFigure({item}:{item:Reasoning}){
  const [show,toggle]=useState(false)
  if(item.subject==='chemistry')return <ChemEvidence number={item.number}/>
  const f=figure(item)
  if(!f)return null
  return <figure className="reason-figure">
    <svg viewBox="0 0 320 174" aria-label={f.label} role="img">{f.base}{show&&f.emphasis}</svg>
    <button className="text-link" aria-pressed={show} onClick={()=>toggle(!show)}>{show?'隐藏线索':'标出图中线索'}</button>
    {show&&<figcaption>{f.note}</figcaption>}
  </figure>
}
