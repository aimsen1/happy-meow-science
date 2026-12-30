import { useState, type ReactNode } from 'react'

const ink='#213b50',teal='#0d6c63',rust='#a63e1b',aqua='#b2e4ed',gold='#ffd188'
const seq=(n:number)=>Array.from({length:n},(_,i)=>i)
function label(x:number,y:number,t:ReactNode,c=ink){
  return <text x={x} y={y} fill={c} textAnchor="middle">{t}</text>
}
function path(d:string,c=ink,dashed=false){
  return <path d={d} stroke={c} strokeWidth="2" strokeDasharray={dashed?'5 3':undefined} fill="none"/>
}
function block(x:number,y:number,w:number,h:number,c:string){
  return <rect x={x} y={y} width={w} height={h} fill={c} rx="3"/>
}
function ball(x:number,y:number,t:string,r=16){
  return <g><circle cx={x} cy={y} r={r} fill={t==='O'?rust:t==='H'?teal:ink}/>
    {label(x,y+5,t,'white')}</g>
}
function beaker(x:number,fill:string,title:string){
  return <g transform={'translate('+x+' 0)'}>
    {block(0,62,84,68,fill)}
    {path('M0 30v100h84V30M-5 30H6M78 30H89')}
    {path('M5 50h11M5 76h11M5 102h11')}
    {label(42,158,title)}
  </g>
}
function compare(caption:string,target:string,diagram:ReactNode){
  return {caption,target,diagram}
}
function scene(unit:number,on:boolean){
  switch(unit){
    case 1:return compare('水的凹液面与量筒刻度','看视线穿过近侧刻度的位置。俯视时交点在最低处上方。',<>
      <path d="M153 86Q188 106 223 86V151H153Z" fill={aqua}/>
      {path('M153 15V152H223V15M153 86Q188 106 223 86')}
      {seq(7).map(i=><g key={i}>{path('M153 '+(36+i*15)+'h12')}{label(245,41+i*15,33-i)}</g>)}
      {label(277,22,'mL')}{label(50,130,'平视')}
      {path('M25 96H188',teal,true)}
      {on&&<>{path('M30 28.29L188 96',rust)}{label(70,25,'俯视',rust)}<circle cx="153" cy="81" r="4" fill={rust}/></>}
    </>)
    case 2:return compare('同温同压下两次气体体积','虚框是除去的部分。求占比时要与整条初始体积比较。',<>
      {label(154,26,'原空气 100 mL')}{block(30,40,260,31,teal)}
      {block(30,95,205.4,31,teal)}
      {label(128,152,'剩余 79 mL')}
      {on&&<>{path('M235.4 95h54.6v31h-54.6Z',rust,true)}{label(265,116,'？',rust)}</>}
    </>)
    case 3:return compare('氯离子的电子层示意','按层数出 2、8、8 个电子，比较电子总数与核内质子数。',<>
      {[2,8,8].map((n,i)=><g key={i}>
        <circle cx="91" cy="86" r={32+21*i} fill="none" stroke="#89afba"/>
        {seq(n).map(j=><circle key={j} cx={91+(32+21*i)*Math.cos(j*2*Math.PI/n)} cy={86+(32+21*i)*Math.sin(j*2*Math.PI/n)} r="5" fill={on&&i===2&&j===0?rust:teal}/>)}
      </g>)}
      {label(91,91,'+17')}{label(240,52,'核内 17 个质子')}{label(240,88,'核外 18 个电子')}
      {on&&label(240,126,'电子多 1 个',rust)}
    </>)
    case 4:return compare('一个化学式单元的原子计数','两个括号组各含一个 O 和一个 H。示意图只用于计数。',<>
      {label(160,26,'Ca(OH)₂')}{ball(63,91,'Ca',25)}
      {[61,121].map(y=><g key={y}>
        {block(131,y-26,130,52,on?gold:aqua)}{ball(172,y,'O')}{ball(220,y,'H')}
      </g>)}
      {on&&label(288,97,'两组',rust)}
    </>)
    case 5:return compare('水分解前后的分子模型','逐种数原子。两侧各有 4 个 H 和 2 个 O，球大小不表示质量。',<>
      {label(69,22,'反应前')}{label(244,22,'反应后')}
      {[57,119].map(y=><g key={y}>{ball(69,y,'O',18)}{ball(47,y+16,'H',12)}{ball(91,y+16,'H',12)}
        {ball(202,y,'H',12)}{ball(226,y,'H',12)}</g>)}
      {ball(275,70,'O',18)}{ball(275,106,'O',18)}{label(144,92,'→')}
      {on&&label(160,163,'比较同一种字母的总数',teal)}
    </>)
    case 6:return compare('石灰水通气前后的现象','看气泡之间的液体是否仍澄清。浑浊是持续悬浮的细小固体造成的。',<>
      {beaker(37,aqua,'通气前')}{beaker(202,'#d1dfe0','通气后')}
      {seq(24).map(i=><circle key={i} cx={220+(i*17)%62} cy={67+(i*13)%58} r="3" fill="white"/>)}
      {on&&<>{label(242,22,'细小沉淀',rust)}{path('M244 26v49',rust,true)}</>}
    </>)
    case 7:return compare('两组纸上对照，只有氧气条件不同','只看两列不同的那一行，才能判断这组实验检验的因素。',<>
      {label(170,22,'甲')}{label(266,22,'乙')}
      {on&&block(6,91,308,33,gold)}
      {['物质','温度','氧气','结果'].map((t,i)=><g key={t}>{label(57,49+32*i,t)}
        {label(170,49+32*i,['同种等量','达到着火点','接触','燃烧'][i])}
        {label(266,49+32*i,['同种等量','达到着火点','隔绝','未燃烧'][i])}</g>)}
    </>)
    case 8:return compare('两次金属置换记录','两行都出现了铜。把它作为参照，注意箭头表示置换出。',<>
      {[['Fe','Cu'],['Cu','Ag']].map(([a,b],i)=><g key={a}>
        {ball(65,51+i*73,a,25)}{ball(255,51+i*73,b,25)}
        {label(160,42+i*73,'置换出')}{path('M104 '+(55+i*73)+'h110l-8 -5m8 5l-8 5',teal)}
      </g>)}
      {on&&path('M233 65L88 110',rust,true)}
    </>)
    case 9:return compare('稀释前后溶液的质量条','橙色条始终代表 12 g 溶质。增加的是水的质量。',<>
      {[80,120].map((m,i)=><g key={m}>
        {label(160,26+i*74,i?'稀释后　10%':'稀释前　80 g，15%')}
        {block(40,40+74*i,2*m,32,aqua)}{block(40,40+74*i,24,32,gold)}
      </g>)}
      {on&&<>{path('M200 110V151',rust,true)}{label(240,136,'加水',rust)}</>}
    </>)
    case 10:return compare('酚酞在两种溶液中的模拟颜色','两杯均为无色，只有一杯中性。蓝色边框表示玻璃。',<>
      {[38,200].map((x,i)=><g key={x}>
        {beaker(x,'#e7f3f6',on?(i?'pH＝4':'pH＝7'):'无色')}
      </g>)}{label(160,20,'酚酞显色对照')}
    </>)
    case 11:return compare('回收质量和样品组成','把回收的盐与原有盐比较。灰色部分是杂质。',<>
      {label(160,30,'原样共 10 g')}{block(40,43,192,34,aqua)}{block(232,43,48,34,'#cdd1da')}
      {label(136,65,'氯化钠 8 g')}{label(256,65,'2 g')}
      {block(40,108,172.8,34,aqua)}{label(125,131,'回收 7.2 g')}
      {on&&path('M232 78v75H40',rust,true)}
    </>)
    default:return compare('碳酸钙中不同元素贡献的相对质量','氧的贡献要算三份，每份为 16。整条的总份数为 100。',<>
      {label(160,30,'CaCO₃')}
      {['Ca','C','O','O','O'].map((name,i)=>{
        const x=[30,134,165.2,206.8,248.4][i],w=[104,31.2,41.6,41.6,41.6][i]
        return <g key={i}>{block(x,60,w,48,i===0?gold:i===1?'#cdd1da':aqua)}{label(x+w/2,90,name)}{on&&label(x+w/2,133,[40,12,16,16,16][i])}</g>
      })}
    </>)
  }
}
export function ChemEvidence({number}:{number:string}){
  const [show,toggle]=useState(false)
  const f=scene(Number(number.split('.')[0]),show)
  return <figure className="reason-figure">
    <svg viewBox="0 0 320 174" role="img" aria-label={f.caption}>{f.diagram}</svg>
    <button className="text-link" aria-pressed={show} onClick={()=>toggle(!show)}>{show?'隐藏线索':'标出图中线索'}</button>
    {show&&<figcaption>{f.target}</figcaption>}
  </figure>
}
