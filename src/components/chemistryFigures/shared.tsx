type Tone = 'water' | 'blue' | 'red' | 'purple' | 'green' | 'gold' | 'mineral'
export const text = (x: number,y: number,value: string) => <text x={x} y={y}>{value}</text>
export const ink = (d: string, className?: string) => <path d={d} className={className}/>
export const box = (x: number,y: number,width: number,height: number, className = 'fig-fill') =>
  <rect x={x} y={y} width={width} height={height} rx="5" className={className}/>
export const colorBox = (x: number,y: number,w: number,h: number,tone: Tone) =>
  <rect x={x} y={y} width={w} height={h} rx="2" className={'chem-shape chem-'+tone}/>
export const atom = (x: number,y: number,r: number,tone: Tone,caption?: string) => <g>
  <circle cx={x} cy={y} r={r} className={'chem-shape chem-'+tone}/>
  {!caption && r >= 4 && <ellipse cx={x-r*.3} cy={y-r*.38} rx={r*.37} ry={r*.19} fill="white" stroke="none" opacity=".62"/>}
  {caption && <text x={x} y={y+3.9} style={{fontSize:Math.min(14,r*1.25, r*2.75/caption.length),fontWeight:700}}>{caption}</text>}
</g>
export function arrow(x1: number,y1: number,x2: number,y2: number, tone = 'fig-accent') {
  const angle=Math.atan2(y2-y1,x2-x1)
  const bx=x2-7*Math.cos(angle), by=y2-7*Math.sin(angle)
  const dx=4*Math.sin(angle), dy=4*Math.cos(angle)
  return ink('M'+x1+' '+y1+'L'+x2+' '+y2+'M'+(bx-dx)+' '+(by+dy)+'L'+x2+' '+y2+' '+(bx+dx)+' '+(by-dy),tone)
}
export function water(x: number,y: number,scale = 1) {
  return <g transform={'translate('+x+' '+y+') scale('+scale+')'}>
    {ink('M-9 8L0 0l9 8')}{atom(0,0,7,'red')}{atom(-9,8,4.5,'water')}{atom(9,8,4.5,'water')}
  </g>
}
export function flask(x: number,y: number,tone: Tone='water') {
  return <g transform={'translate('+x+' '+y+')'}>
    {ink('M-14 0h28m-25 0v25l-23 40q-3 10 8 10h52q11 0 8-10L11 25V0','fig-fill')}
    <path d="M-24 49h48l9 17q2 8-8 8h-50q-10 0-8-8z" className={'chem-shape chem-'+tone}/>
  </g>
}
export function cup(x:number,y:number,w:number,h:number,level:number,tone:Tone='water') {
  const surface = y + h * (1-level)
  const base = y + h
  return <g>
    <path d={`M${x} ${y}V${base-5}q0 5 5 5h${w-10}q5 0 5-5V${y}`} fill="var(--fig-wash)" fillOpacity=".42"/>
    <path d={`M${x+1} ${surface}q${w/2-1} 3 ${w-2} 0V${base-5}q0 4-4 4h${10-w}q-4 0-4-4Z`}
      className={'chem-shape chem-'+tone} stroke="none"/>
    <path d={`M${x+1} ${surface}q${w/2-1} 3 ${w-2} 0`} className="fig-accent" strokeWidth="1.3"/>
    <path d={`M${x+5} ${y+6}V${base-6}`} stroke="#fff" opacity=".55" strokeWidth="2.5"/>
    {ink(`M${x-4} ${y-2}l4 2V${base-5}q0 5 5 5h${w-10}q5 0 5-5V${y}l3-2`)}
    {h>50 && [12,20,28].map((dy,i)=><path key={dy} d={`M${x+w} ${y+dy}h${i===1?-5:-9}`} opacity=".55" strokeWidth="1"/>)}
  </g>
}
export function row(items: string[][], widths: number[], startY: number, rowHeight: number) {
  const start = (384-widths.reduce((a,b)=>a+b,0))/2
  return items.map((items,rowIndex)=><g key={rowIndex}>
    {items.map((item,column)=>{
      const x=start+widths.slice(0,column).reduce((a,b)=>a+b,0)
      const y=startY+rowHeight*rowIndex
      return <g key={column}>{box(x,y,widths[column],rowHeight,rowIndex===0?'fig-shade':'fig-fill')}{text(x+widths[column]/2,y+rowHeight/2+5,item)}</g>
    })}
  </g>)
}
