import { BlockPuzzle } from './BlockPuzzle'
import { views } from '../../lib/blockViews'
export { views } from '../../lib/blockViews'
import { LabNotes } from './LabNotes'
import { useState, type ReactNode } from 'react'
import './mathStudio.css'

const teal='#056f65', amber='#af4521', dark='#233d53', light='#bcd5dc'
const range=(n:number)=>Array.from({length:n},(_,i)=>i)
const fmt=(x:number)=>Number(x.toFixed(3))
function line(x:number,y:number,u:number,v:number,color=dark,dash=false){
  return <line x1={x} y1={y} x2={u} y2={v} stroke={color} strokeDasharray={dash?'5 4':undefined} strokeWidth="2"/>
}
function dot(x:number,y:number,c=teal,solid=true){
  return <circle cx={x} cy={y} r="5" fill={solid?c:'white'} stroke={c} strokeWidth="2"/>
}
function label(x:number,y:number,msg:ReactNode,color=dark){
  return <text x={x} y={y} fill={color} textAnchor="middle">{msg}</text>
}
function slide(title:string,n:number,min:number,max:number,set:(x:number)=>void,step=1){
  return <label>{title}　<b>{fmt(n)}</b>
    <input type="range" aria-label={title} value={n} min={min} max={max} step={step} onChange={e=>set(e.currentTarget.valueAsNumber)}/>
  </label>
}
interface Scene {
  id:keyof typeof studios
  headers:string[]
  row:string[]
  title:string
  diagram:ReactNode
  controls:ReactNode
  reading:string
  explanation:string
}
function Board({id,headers,row,title,diagram,controls,reading,explanation}:Scene){
  const [log,save]=useState<{reading:string;row:string[]}[]>([])
  return <div className="math-board">
    <div className="math-tools">
      <div>
        <svg viewBox="0 0 350 238" role="img" aria-label={title+'。'+reading}>{diagram}</svg>
        <p className="math-meter" role="status">{reading}</p>
      </div>
      <div className="math-adjust">{controls}
        <button className="btn-outline" disabled={log[0]?.reading===reading} onClick={()=>save([{reading,row},...log].slice(0,6))}>记录这一组</button>
      </div>
    </div>
    <details className="phys-solve"><summary>为什么会这样？</summary>{explanation}</details>
    {log.length>0&&<section className="math-log"><b>本次最近 6 组 · 最新在前</b>
      <ol>{log.map((r,i)=><li key={i}>{r.reading}</li>)}</ol>
      <LabNotes id={id} headers={headers} rows={log.map(item=>item.row)}/>
      <button className="text-link" onClick={()=>save([])}>清空记录</button>
    </section>}
  </div>
}

export function intervalIntegers(a:number,b:number,left:boolean,right:boolean){
  return range(11).map(i=>i-5).filter(x=>(left?x>=a:x>a)&&(right?x<=b:x<b))
}
function Interval(){
  const [a,A]=useState(1),[b,B]=useState(4),[left,L]=useState(false),[right,R]=useState(true)
  const X=(v:number)=>175+27*v
  const nums=intervalIntegers(a,b,left,right)
  const first='x '+(left?'≥ ':'> ')+a,second='x '+(right?'≤ ':'< ')+b
  return <Board id="line-region" headers={['下界条件','上界条件','整数解个数']} row={[first,second,String(nums.length)]}
    title="数轴上的两个条件和重叠部分"
    controls={<>{slide('下界',a,-5,5,A)}{slide('上界',b,-5,5,B)}
      <div className="phys-links">{['包含下界','包含上界'].map((name,i)=>
        <button key={name} className={(i?right:left)?'btn-fill':'btn-outline'} aria-pressed={i?right:left} onClick={()=>i?R(!right):L(!left)}>{name}</button>)}</div></>}
    diagram={<>
      {label(60,24,first,teal)}{label(285,24,second,amber)}
      {line(X(a),58,338,58,teal)}{dot(X(a),58,teal,left)}
      {line(12,98,X(b),98,amber)}{dot(X(b),98,amber,right)}
      <path d="M328 52l10 6-10 6" fill={teal}/><path d="M22 92l-10 6 10 6" fill={amber}/>
      {a<=b&&<rect x={X(a)} y="50" width={X(b)-X(a)} height="100" fill={teal} opacity=".12"/>}
      {line(14,150,336,150)}
      {range(11).map(i=><g key={i}>{line(X(i-5),144,X(i-5),150)}{label(X(i-5),174,i-5)}
        {nums.includes(i-5)&&dot(X(i-5),150,amber)}</g>)}
      {label(175,212,'下排实心点表示满足两式的整数')}
    </>}
    reading={first+' 且 '+second+'，整数解 '+nums.length+' 个'+(nums.length?'（'+nums.join('、')+'）':'')}
    explanation="先看两条射线的重叠部分，再逐一检查端点是否允许取等号。没有整数解的区间里仍可能有实数，如 1 与 2 之间的 1.5。"/>
}

export function mirrorDistance(a:number,p:number){
  return {best:10*a/(a+3),length:Math.hypot(a,p)+Math.hypot(3,10-p),min:Math.hypot(10,a+3)}
}
function Mirror(){
  const [a,A]=useState(3),[p,P]=useState(2),[show,S]=useState(false)
  const {best,length,min}=mirrorDistance(a,p)
  const x=65+22*p,y=119-22*a
  return <Board id="mirror-path" headers={['第一点岸距','取水点横坐标','总路程','最短路程']} row={[a,fmt(p),fmt(length),fmt(min)].map(String)}
    title="岸上两点与取水点组成的折线" diagram={<>
    <rect x="0" y="119" width="350" height="119" fill="#c0e5f2"/>
    {line(0,119,350,119,teal)}{label(30,143,'河岸')}
    {range(11).map(i=><g key={i}>{line(65+i*22,119,65+i*22,125)}{label(65+i*22,143,i)}</g>)}
    {line(65,y,65,119,dark,true)}{line(285,53,285,119,dark,true)}
    {show&&<>{line(65,119,65,238-y,dark,true)}{line(65,238-y,285,53,teal,true)}
      {line(65,238-y,x,119,amber,true)}{dot(65,238-y)}{label(40,238-y,'A′')}</>}
    {line(65,y,x,119,amber)}{line(x,119,285,53,amber)}
    {dot(65,y)}{dot(285,53)}{dot(x,119,amber)}
    {label(42,y+3,'A')}{label(305,55,'B')}<g transform={'translate('+x+' 104)'}><circle r="10" fill={amber}/>{label(0,5,'P','white')}</g>
  </>} controls={<>{slide('A 到岸的距离',a,1,4,A)}{slide('取水点位置',p,0,10,P,.01)}
    <div className="phys-links"><button className="btn-outline" aria-pressed={show} onClick={()=>S(!show)}>{show?'隐藏镜像':'显示镜像'}</button>
    <button className="btn-fill" onClick={()=>{P(best);S(true)}}>最短路径</button></div></>}
    reading={'岸距 '+a+' 和 3，P 在 '+fmt(p)+'，总路程约 '+fmt(length)+'，最短约 '+fmt(min)}
    explanation="A 与镜像 A′ 到 P 等距。把 AP 换成 A′P，折线 A′PB 不短于直线段 A′B。三点共线时取到最小值。岸上两个垂足相距 10，交点按两端的岸距之比分割这 10 个单位。"/>
}

export function bounds(n:number){
  return [n*Math.sin(Math.PI/n),n*Math.tan(Math.PI/n)]
}
function Polygon(){
  const [step,set]=useState(0)
  const n=6*2**step,[lower,upper]=bounds(n)
  function poly(outer:boolean){
    const r=outer?86/Math.cos(Math.PI/n):86
    return range(n).map(i=>{
      const t=(2*i+(outer?1:0))*Math.PI/n
      return (175+r*Math.cos(t))+','+(111+r*Math.sin(t))
    }).join(' ')
  }
  return <Board id="polygon-bounds" headers={['边数','下界','上界']} row={[n,Math.floor(lower*1e5+1e-9)/1e5,Math.ceil(upper*1e5)/1e5].map(String)}
    title="内接与外切正多边形" diagram={<>
    <polygon points={poly(true)} stroke={amber} strokeWidth="2" fill="#f6d6ae"/>
    <circle cx="175" cy="111" r="86" fill="white" stroke={dark} strokeWidth="2"/>
    <polygon points={poly(false)} stroke={teal} fill="#abe0d8" strokeWidth="2"/>
    {line(89,111,261,111,dark,true)}{label(175,100,'直径 2')}{dot(175,111)}
    {label(92,227,'内接 · 下界',teal)}{label(258,227,'外切 · 上界',amber)}
  </>} controls={<>{slide('从六边形加倍次数',step,0,4,set)}
    <div className="phys-links">{[6,12,24,48,96].map((v,i)=><button key={i} className={step===i?'btn-fill':'btn-outline'} aria-pressed={step===i} onClick={()=>set(i)}>{v} 边</button>)}</div></>}
    reading={n+' 边　'+(Math.floor(lower*1e5+1e-9)/1e5)+' ＜ π ＜ '+(Math.ceil(upper*1e5)/1e5)}
    explanation="圆半径取 1。每条内接边的一半为 sin(180°/n)，外切边的一半为 tan(180°/n)。周长除以直径得到两界。为保证仍夹住 π，下界向下、上界向上保留五位小数。采用现代三角函数教学重算。"/>
}

export function pascal(n:number,k:number):number{
  if(k<0||k>n)return 0
  if(k===0||k===n)return 1
  return pascal(n-1,k-1)+pascal(n-1,k)
}
function Pascal(){
  const [n,N]=useState(4),[k,K]=useState(2)
  const a=pascal(n-1,k-1),b=pascal(n-1,k)
  return <Board id="pascal-array" headers={['层数','位置','路径数']} row={[n,k,a+b].map(String)}
    title="杨辉三角，橙色格来自上层绿色格" diagram={<>
    {range(9).map(i=>range(i+1).map(j=>{
      const x=175+(j-i/2)*37,y=17+i*25
      const selected=n===i&&j===k,source=i===n-1&&(j===k||j===k-1)
      return <g key={i+'-'+j}><rect x={x-16} y={y-11} width="32" height="22" rx="7" fill={selected?amber:source?teal:'#d0e3e6'}/>
        {label(x,y+5,pascal(i,j),selected||source?'white':dark)}</g>
    }))}
  </>} controls={<>{slide('层数（从 0 计）',n,1,8,t=>{N(t);K(Math.min(t,k))})}
    {slide('位置（从 0 计）',k,0,n,K)}<p>上层绿色格相加，得到本层橙色格。</p></>}
    reading={'第 '+n+' 层，位置 '+k+'　'+a+'＋'+b+'＝'+(a+b)+' 条路'}
    explanation="到达指定格的最后一步只有左下或右下两种可能。把来自两个上层位置的走法相加，边界以外按零种处理。每一层总数都是上一层的两倍。"/>
}

function Shadow(){
  const [a,A]=useState(2),[b,B]=useState(6)
  const h=2*b/a,scale=Math.min(20,166/Math.max(2,h))
  function object(x:number,height:number,len:number,tree:boolean){
    const y=193-height*scale,u=x+len*scale
    return <g>
      {line(x,193,u,193,amber)}{line(x,y,u,193,'#ad6a05',true)}
      <rect x={x-3} y={y} width="6" height={193-y} fill="#805337"/>
      {tree&&<path d={'M'+x+' '+y+'l-18 '+height*scale*.7+'h36Z'} fill={teal}/>}
      {label(x,y-8,fmt(height)+' m')}{label((x+u)/2,218,len+' m',amber)}
    </g>
  }
  return <Board id="survey-height" headers={['杆影长','树影长','树高']} row={[a+' m',b+' m',fmt(h)+' m']}
    title="同一时刻的杆影和树影" diagram={<>
    <rect y="193" width="350" height="45" fill="#c8e2cf"/>
    <circle cx="45" cy="40" r="19" fill="#efb840"/>
    {object(38,2,a,false)}{object(172,h,b,true)}
  </>} controls={<>{slide('杆影长度（m）',a,1,5,A)}{slide('树影长度（m）',b,2,8,B)}</>}
    reading={'杆高 2 m，影长比 '+b+'∶'+a+'，树高约 '+fmt(h)+' m'}
    explanation="假设地面水平，树和杆竖直，太阳光平行。两个直角三角形有相同锐角，所以树高除以树影等于杆高除以杆影。改变影长组合后，图会等比例缩放。"/>
}

function Mean(){
  const [x,X]=useState(8),[y,Y]=useState(2)
  const data=[y,4,5,6,x],avg=data.reduce((sum,n)=>sum+n,0)/data.length
  const height=(n:number)=>198-n*9
  return <Board id="mean-balance" headers={['最小值','最大值','均值','中位数']} row={[y,x,fmt(avg),5].map(String)}
    title="五项数据和两条统计线" diagram={<>
    {data.map((n,i)=><g key={i}>
      <rect x={26+i*46} y={height(n)} width="30" height={n*9} fill="#78b9b6" rx="4"/>
      {label(41+i*46,237,n)}{label(41+i*46,216,'第'+(i+1)+'项')}
    </g>)}
    {line(12,198,253,198)}{line(12,height(5),253,height(5),dark,true)}
    {line(12,height(avg),253,height(avg),amber)}
    {label(293,55,'均值',amber)}{label(293,76,fmt(avg),amber)}
    {label(293,121,'中位数')}{label(293,142,5)}
  </>} controls={<>{slide('第一项',y,0,4,Y)}{slide('第五项',x,6,20,X)}</>}
    reading={data.join('、')+'　均值 '+fmt(avg)+'，中位数 5'}
    explanation="橙线表示总和除以 5，虚线表示排好序的第三个数。滑块只改变两端的数据，第三个数始终是 5。两线重合时，均值等于中位数。"/>
}

export function chord(r:number,d:number){
  return d>r?null:2*Math.sqrt(r*r-d*d)
}
function Tangent(){
  const [r,R]=useState(5),[d,D]=useState(3)
  const length=chord(r,d),y=109+d*14,half=(length??0)*7
  return <Board id="circle-line" headers={['半径','圆心距','交点数','弦长']} row={[String(r),String(d),length===null?'0':length===0?'1':'2',length===null?'无':length===0?'无弦（只有切点）':String(fmt(length))]}
    title="直线与圆的位置及弦长" diagram={<>
    <circle cx="175" cy="109" r={14*r} fill="#c1e2e1" stroke={teal} strokeWidth="2"/>
    {line(14,y,336,y,amber)}{line(175,109,175,y,dark,true)}
    {d>0&&<path d={'M175 '+(y-8)+'h8v8'} stroke={dark} fill="none"/>}
    {length!==null&&<>{line(175,109,175+half,y)}{dot(175-half,y,amber)}{dot(175+half,y,amber)}</>}
    {dot(175,109)}{label(161,98,'O')}{label(42,y-7,'直线',amber)}
    {label(290,29,'半径 '+r)}{label(290,52,'距离 '+d)}
  </>} controls={<>{slide('圆半径',r,1,7,R)}{slide('圆心到直线距离',d,0,8,D)}
    <button className="btn-fill" onClick={()=>D(r)}>移动到相切</button></>}
    reading={'r＝'+r+'，d＝'+d+'　'+(length===null?'相离，无交点':length===0?'相切，一个交点':'相交，两交点，弦长约 '+fmt(length))}
    explanation="距离大于零且小于半径时，半径、垂线段与半弦构成直角三角形，弦长为 2√(r²－d²)。距离为零时弦就是直径。距离等于半径时只有一个切点，不能再用两个不同交点确定弦。"/>
}


function Blocks(){
  const [h,set]=useState([1,3,3,3])
  const {front,side,total}=views(h)
  function projection(data:number[],x:number,name:string){
    return <g><rect x={x} y="46" width="38" height="57" fill="#e4edef"/>{data.map((n,i)=>range(n).map(j=><rect key={i+'-'+j} x={x+i*19} y={84-j*19} width="19" height="19" fill={teal} stroke="white"/>))}
      {label(x+19,122,name)}</g>
  }
  return <><Board id="block-views" headers={['前左','前右','后左','后右','主视高度','左视高度','总块数']} row={[...h.map(String),front.join('、'),side.join('、'),String(total)]}
    title="立体积木、主视、左视及带层数的俯视图" diagram={<>
    <path d="M89 128l78 38-78 38-78-38Z" fill="#d1e2e5"/>
    {[2,3,0,1].map(i=>range(h[i]).map(j=>{
      const c=i%2,row=i<2?1:0
      return <g key={i+'-'+j} transform={'translate('+(89+(c-row)*39)+' '+(128+(c+row)*19-j*37)+')'} stroke="white">
        <path d="M0 -37l39 19-39 19-39-19Z" fill="#a1dcd0"/>
        <path d="M-39 -18L0 1v37l-39 -19Z" fill={teal}/>
        <path d="M0 1l39 -19v37L0 38Z" fill="#418ca2"/>
      </g>
    }))}
    {label(91,229,'正面 ↗')}{projection(front,195,'主视')}{projection(side,277,'左视')}
    {h.map((n,i)=><g key={i}><rect x={229+i%2*28} y={i<2?170:142} width="28" height="28" fill={n?'#96cfbf':'white'} stroke={dark}/>
      {label(243+i%2*28,i<2?190:162,n)}</g>)}
    {label(257,222,'俯视标层数')}
  </>} controls={<>{h.map((n,i)=> <div key={i}>{slide(['前左','前右','后左','后右'][i]+'层数',n,0,3,v=>set(h.map((old,k)=>k===i?v:old)))}</div>)}</>}
    reading={'前排 '+h.slice(0,2).join('、')+'，后排 '+h.slice(2).join('、')+'，共 '+total+' 块'}
    explanation="每列从地面连续堆起。从正面看每个左右位置的最大高度，从左面看后排在左、前排在右。俯视图中的数字是教学提示，普通俯视图只显示哪些格被占用。"/>
    <BlockPuzzle heights={h} apply={set}/>
  </>
}
const studios={'line-region':Interval,'mirror-path':Mirror,'polygon-bounds':Polygon,'pascal-array':Pascal,
  'survey-height':Shadow,'mean-balance':Mean,'circle-line':Tangent,'block-views':Blocks}
export function studio(id:keyof typeof studios){return studios[id]}
