import { rounded, type GraphCase } from '../data/graphs'

const teal='#106e65', ink='#233e54', red='#ac421c', water='#a8dbed', gold='#ffd187'
const seq=(n:number)=>Array.from({length:n},(_,i)=>i)
const text=(x:number,y:number,value:string,c=ink)=><text x={x} y={y} textAnchor="middle" fill={c}>{value}</text>
function arrow(x:number,y:number,dx:number,dy:number,c=red){
  const len=Math.hypot(dx,dy)
  if(!len)return null
  return <g transform={'translate('+x+' '+y+') rotate('+Math.atan2(dy,dx)*180/Math.PI+')'}>
    <path d={'M0 0H'+len} strokeWidth="2.5" stroke={c}/>
    <path d={'M'+len+' 0l-7 -4v8Z'} fill={c}/>
  </g>
}
function level(x:number,y:number,w:number,h:number,fill:string){
  return <rect x={x} y={y} width={w} height={h} rx="2" fill={fill}/>
}
function Beaker({x,y}:{x:number;y:number}){
  return <>
    {level(47,112-x*12,90,x*12,water)}
    <path d="M46 27v87h92V27M38 27h16M130 27h16" fill="none" stroke={ink} strokeWidth="3"/>
    {seq(7).map(i=><path key={i} d={'M48 '+(112-i*12)+'h14'} stroke={teal}/>)}
    {level(23,116,138,34,ink)}
    {text(92,139,y+' g','white')}
    {text(224,49,'空杯 12 g')}
    {text(224,83,'液体 '+rounded(y-12)+' g',teal)}
    {text(224,117,'体积 '+x+' cm³')}
  </>
}

function WaterColumn({x,floating}:{x:number;floating:boolean}){
  const bottom=56+14*x
  return <>
    {level(12,56,166,96,water)}
    <path d="M12 56H178" stroke={teal} strokeWidth="2"/>
    {seq(7).map(i=><g key={i}>
      <path d={'M12 '+(56+i*14)+'h10'} stroke={teal}/>
      {i%2===0&&text(33,61+i*14,String(i))}
    </g>)}
    {floating?<g>
      <rect x="64" y={bottom-56} width="64" height="56" fill={gold} stroke={ink} strokeWidth="2"/>
      {level(65,Math.max(56,bottom-56),62,Math.min(x,4)*14,'#329683')}
      {arrow(149,bottom,0,-Math.min(x,4)*13)}
      {text(245,42,'深度 / cm')}
      {text(245,76,'浸入 '+Math.min(x,4)+' cm',teal)}
      {text(245,110,'排水体积')}
      {text(245,135,Math.min(x,4)*100+' cm³',teal)}
    </g>:<>
      <path d={'M102 12V'+bottom} stroke={ink} strokeDasharray="4 4"/>
      <circle cx="102" cy={bottom} r="10" fill={gold} stroke={ink} strokeWidth="2"/>
      {arrow(90-x*6,bottom,6*x,0)}{arrow(114+x*6,bottom,-6*x,0)}
      {text(245,50,'深度 / m')}
      {text(245,83,'同深处液体')}
      {text(245,108,'各方向压强相等')}
    </>}
  </>
}

function Circuit({x,y,power}:{x:number;y:number;power:boolean}){
  return <>
    <path d="M84 37H26V124H63M127 124H161V37H104" fill="none" stroke={ink} strokeWidth="3"/>
    <path d="M84 16V58M104 26V48" stroke={ink} strokeWidth="4"/>
    {text(68,27,'＋')}{text(119,27,'−')}
    <rect x="63" y="109" width="64" height="30" stroke={ink} strokeWidth="2" fill={gold}/>
    {text(95,129,(power?4:x)+' Ω')}
    {text(94,83,(power?x:3)+' V')}
    {arrow(26,49,0,(power?x/4:y)*19)}
    {text(241,30,power?'电功率 / W':'电流 / A')}
    {level(200,50,82,74,'#deeaec')}
    {level(200,124-74*y/(power?9:3),82,74*y/(power?9:3),teal)}
    {text(241,145,y+(power?' W':' A'))}
  </>
}

function Picture({g,x}:{g:GraphCase;x:number}){
  const y=rounded(g.value(x))
  switch(g.id){
    case 'walk':return <>
      {level(20,100,278,8,ink)}
      {seq(7).map(i=><g key={i}>{level(26+i*44,109,2,9,ink)}{text(27+i*44,137,i*2+'')}</g>)}
      <g transform={'translate('+(27+22*y)+' 85)'} strokeWidth="2.5" stroke={teal} fill="none">
        <circle cx="-12" cy="6" r="9"/><circle cx="12" cy="6" r="9"/>
        <path d="M-12 6l9-14 5 14h-14M2 6l6-15 4 15M-3-8h11l-2-5h6M-9-9h8"/>
        <circle cx="-1" cy="-35" r="5" fill={gold}/>
        <path d="M0-30l-6 13 8 8M-6-17l6 11M0-28l8 14"/>
      </g>
      {text(159,22,x<2?'前段 4 m/s':x<4?'停车中':x<6?'后段 2 m/s':'到达终点',teal)}
      {text(159,156,'累计路程 / m')}
    </>
    case 'echo':return <>
      {level(19,57,14,49,ink)}
      <path d="M34 68l13-10v45l-13-10Z" fill={teal}/>
      <path d={'M'+(51+x*38)+' 28l15 10-4 23 10 21-11 28 6 22h-16Z'} fill="#ac896d"/>
      {arrow(50,67,x*38,0)}{arrow(50+x*38,95,-x*38,0,teal)}
      {text(159,22,'去程 '+y+' m',red)}{text(159,150,'回程 '+y+' m',teal)}
    </>
    case 'mass':return <Beaker x={x} y={y}/>
    case 'spring':{
      const h=y*5
      return <>
        {level(23,13,166,7,ink)}
        <polyline points={seq(19).map(i=>(i===0||i===18?90:i%2?72:108)+','+(20+h*i/18)).join(' ')} fill="none" stroke={teal} strokeWidth="3"/>
        <path d="M33 70H193" stroke={ink} strokeDasharray="4 4"/>
        {arrow(90,20+h,0,x*4)}
        {text(239,42,'原长 10 cm')}
        {text(239,82,'伸长 '+2*x+' cm',red)}
        {text(239,122,'总长 '+y+' cm',teal)}
      </>
    }
    case 'depth':case 'float':return <WaterColumn x={x} floating={g.id==='float'}/>
    case 'lever':return <>
      <path d="M174 94l-17 28h34Z" fill={teal}/>
      {level(26,86,260,9,ink)}
      {arrow(174-23*x,86-3*y,0,3*y)}
      {arrow(266,68,0,18)}
      {text(100,18,'动力 '+y+' N',red)}{text(253,51,'阻力 6 N',red)}
      {text(103,143,'动力臂 '+x+' cm')}{text(244,143,'阻力臂 4 cm')}
      <path d={'M'+(174-23*x)+' 106H174M174 106H266'} stroke={ink} strokeDasharray="4 3"/>
    </>
    case 'work':return <>
      <rect x="38" y={133-y*1.65} width={x*36} height={y*1.65} fill="#a4dcd5" stroke={teal} strokeWidth="2"/>
      <path d="M38 19v114h242" stroke={ink} strokeWidth="2" fill="none"/>
      {text(113,18,'功率 '+y+' W')}
      {text(159,155,'用时 '+x+' s')}
      {text(220,45,'面积对应功')}
      {text(220,67,'60 J',teal)}
    </>
    case 'ohm':case 'power':return <Circuit x={x} y={y} power={g.id==='power'}/>
    default:{
      const melt=g.id==='melt',h=melt?24+8*(y+8):24+x*14
      return <>
        {level(50,19,22,116,'#d7e6eb')}
        {level(55,135-h,12,h,red)}
        <circle cx="61" cy="134" r="16" fill={red}/>
        {seq(7).map(i=><path key={i} d={'M75 '+(25+15*i)+'h10'} stroke={ink}/>)}
        {text(199,39,(melt?'温度 ':'升温 ')+(melt?y:x)+' ℃',red)}
        {text(199,79,melt?(x<2?'固态冰升温':x===2?'刚到熔点':'熔化阶段'):'吸热 '+y+' kJ',teal)}
        {text(199,119,melt?'加热 '+x+' min':'水的质量 0.5 kg')}
      </>
    }
  }
}

export function GraphScene({g,x}:{g:GraphCase;x:number}){
  return <figure className="pair-scene">
    <figcaption>观察 B 点 · {g.x} {x} {g.xu}</figcaption>
    <svg viewBox="0 0 318 164" role="img" aria-label={g.title+'，'+g.x+x+g.xu+'，'+g.y+rounded(g.value(x))+g.yu}>
      <Picture g={g} x={x}/>
    </svg>
  </figure>
}
