import type { ReactNode } from 'react'

function Frame({label,children}:{label:string;children:ReactNode}){
  return <svg className="workshop-figure" role="img" aria-label={label} viewBox="0 0 360 192">
    {children}
  </svg>
}

function Lines({x}:{x:number}){
  const u = 45 + x*43
  const v = 96-(6-2*x)*12
  const w = 96-x*12
  return <Frame label={'横坐标为 '+x+' 时两条直线的高度分别为 '+(6-2*x)+' 和 '+x}>
    <path d="M35 96H330M45 12V177" stroke="currentColor"/>
    <text x="333" y="101">x</text><text x="7" y="16">y</text>
    {[0,1,2,3,4,5,6].map(n=><g key={n}>
      <path d={'M'+(45+43*n)+' 24v144'} className="guide"/>
      <text x={45+n*43} y="186" textAnchor="middle">{n}</text>
    </g>)}
    {[-6,-3,3,6].map(n=><text key={n} x="30" y={101-12*n} textAnchor="end">{n}</text>)}
    <path d="M45 24L303 168" className="first"/>
    <path d="M45 96L303 24" className="second"/>
    <path d={'M'+u+' 20V171'} stroke="currentColor" strokeDasharray="4 3"/>
    <circle cx={u} cy={v} r="6" fill="var(--brand)"/>
    <circle cx={u} cy={w} r="4" fill="var(--work-blue)" stroke="var(--surface)"/>
    <text x="69" y="23">y = 6 − 2x</text><text x="256" y="19">y = x</text>
  </Frame>
}

function Tile({a}:{a:number}){
  // The four hypotenuses form the outer square. Each right angle faces inwards.
  const scale=146/Math.hypot(a,6)
  const b=6*scale, leg=a*scale
  const d=(leg-b)/2
  return <Frame label={'四个直角三角形围出的正方形边长为 '+Math.abs(a-6)}>
    <g transform={'translate(98 96) rotate('+(Math.atan2(b,leg)*180/Math.PI)+')'}>
      {[0,90,180,270].map((angle,i)=><polygon key={angle} transform={'rotate('+angle+')'}
        points={[-(leg+b)/2,-d,d,-d,d,-(leg+b)/2].join(' ')}
        fill={i%2?'var(--work-blue)':'var(--brand)'} stroke="var(--surface)" strokeWidth="1.4"/>)}
    </g>
    <text x="196" y="61">直角边 {a} 和 6</text>
    <text x="196" y="96">空隙边长 {Math.abs(a-6)}</text>
    <text x="196" y="131">空隙面积 {(a-6)**2}</text>
  </Frame>
}

function Shadows({x}:{x:number}){
  return <Frame label={'同一光照下，标杆影长 3 米，树影长 '+x+' 米'}>
    <path d="M16 156H344" stroke="currentColor"/>
    {[[40,3],[126,x]].map(([left,width])=><g key={left}>
      <path d={'M'+left+' 156v-'+width*7+'l'+width*10.5+' '+width*7+'Z'} fill="var(--tint)" stroke="var(--brand)" strokeWidth="2"/>
      <path d={'M'+left+' 156h'+width*10.5} className="second"/>
      <text x={left} y={146-width*7} textAnchor="middle">{left===40?'标杆':'树'}</text>
      <text x={left+width*5.25} y="179" textAnchor="middle">{width} 米</text>
    </g>)}
  </Frame>
}

function Pascal({n}:{n:number}){
  let row=[1]
  const rows=[row]
  for(let i=1;i<=n;i++){
    row=Array.from({length:i+1},(_,j)=>(row[j-1]??0)+(row[j]??0))
    rows.push(row)
  }
  return <Frame label={'第 '+n+' 行为 '+row.join('、')}>
    {rows.slice(-4).map((values,i,list)=>{
      const y=35+i*43
      return <g key={i}>
        {values.map((v,j)=>{
          const x=180+(j-(values.length-1)/2)*32
          return <g key={j}>
            {i<list.length-1 && <path d={'M'+(x-16)+' '+(y+29)+'l16 -20 16 20'} fill="none" stroke="var(--muted)"/>}
            <text x={x} y={y} textAnchor="middle" fontWeight={i===list.length-1?750:400}>{v}</text>
          </g>
        })}
      </g>
    })}
  </Frame>
}

function Rays({x}:{x:number}){
  const screen=130+8*x
  return <Frame label={'小孔在物体与光屏之间，物体顶端的光线向下穿孔，在屏上落到下方。屏距 '+x+' 厘米'}>
    <path d="M15 92H342" className="guide"/>
    <path d="M130 18V89M130 95V168" stroke="currentColor" strokeWidth="4"/>
    <path d={'M'+screen+' 25V160'} stroke="currentColor" strokeWidth="2"/>
    <path d={'M34 68L'+screen+' '+(92+2*x)} className="first"/>
    <path d={'M34 116L'+screen+' '+(92-2*x)} className="second"/>
    <path d="M34 116V68m-6 8 6-8 6 8" stroke="currentColor" strokeWidth="3" fill="none"/>
    <path d={'M'+screen+' '+(92-2*x)+'v'+4*x+'m-5 -6 5 6 5 -6'} stroke="currentColor" strokeWidth="3" fill="none"/>
    <text x="34" y="52" textAnchor="middle">物</text><text x="130" y="184" textAnchor="middle">小孔</text>
    <text x={screen} y="18" textAnchor="middle">光屏</text>
  </Frame>
}

function Lever({x}:{x:number}){
  const hook=102+x*28
  return <Frame label={'水平位置受力示意。左力臂 2 分米，右力臂 '+x+' 分米。'}>
    <path d="M18 78H342" stroke="currentColor" strokeWidth="6"/>
    <path d="M102 82l-12 18h24Z" fill="var(--muted)"/>
    {Array.from({length:12},(_,i)=><circle key={i} cx={18+i*28} cy="78" r="2" fill="var(--surface)"/>)}
    <path d="M46 82v66m-6 -8 6 8 6 -8" className="first"/>
    <path d={'M'+hook+' 82v33m-6 -8 6 8 6 -8'} className="second"/>
    <text x="46" y="169" textAnchor="middle">20 N</text>
    <text x={hook} y="137" textAnchor="middle">10 N</text>
    <path d={'M46 62V51H'+hook+'V62M102 51v11'} fill="none" stroke="currentColor"/>
    <text x="75" y="42" textAnchor="middle">2 dm</text>
    <text x={(102+hook)/2+9} y="42" textAnchor="middle">{x} dm</text>
    <text x="179" y="185" textAnchor="middle">水平位置的受力示意</text>
  </Frame>
}

function Slope({t}:{t:number}){
  return <Frame label={'前 '+t+' 秒累计走过 '+5*t*t+' 厘米。相同时间间隔内的位移逐次增大。'}>
    <path d="M24 30L330 138" className="guide"/>
    {Array.from({length:t},(_,i)=><path key={i} className={i===t-1?'second':'first'}
      d={'M'+(24+8.5*i*i)+' '+(30+3*i*i)+'l'+8.5*(2*i+1)+' '+3*(2*i+1)}/>)}
    {Array.from({length:t+1},(_,i)=><g key={i}>
      <circle cx={24+8.5*i*i} cy={30+3*i*i} r={i===t?6:3} fill="currentColor"/>
      <text x={24+8.5*i*i} y={30+3*i*i+(i%2?27:-13)} textAnchor="middle">{i}s</text>
    </g>)}
    <text x="18" y="180">蓝色线段表示最后一秒走过的路程</text>
  </Frame>
}

function Column({h}:{h:number}){
  return <Frame label={'柱高 '+h+' 米，柱底水压为 '+10*h+' 千帕。虚线为平衡高度。'}>
    <rect x="54" y={166-h*12} width="72" height={h*12} fill="var(--work-blue)" opacity=".75"/>
    <path d="M54 166V12H126V166" fill="none" stroke="currentColor" strokeWidth="2"/>
    <path d="M35 46H160" stroke="currentColor" strokeDasharray="5 3"/>
    <text x="168" y="50">平衡高度 10 米</text>
    <text x="168" y="93">水柱高 {h} 米</text>
    <text x="168" y="125">柱底 {10*h} 千帕</text>
    <path d="M28 166H150" stroke="currentColor"/>
    <text x="168" y="171">基准液面</text>
  </Frame>
}

function Copper({x}:{x:number}){
  return <Frame label={'未反应铜 '+(32-4*x)+' 克，氧化铜 '+5*x+' 克，剩余氧气 '+(10-x)+' 克，总计 42 克'}>
    <text x="15" y="27">密闭体系内的物质共 42 克</text>
    <rect x="12" y="45" width="336" height="37" fill="var(--work-blue)"/>
    <rect x="12" y="45" width={8*(32+x)} height="37" fill="var(--brand)"/>
    <rect x="12" y="45" width={8*(32-4*x)} height="37" fill="var(--copper)"/>
    {['未反应的铜','氧化铜','剩余氧气'].map((s,i)=><g key={s}>
      <rect x="15" y={99+i*30} width="14" height="14" fill={['var(--copper)','var(--brand)','var(--work-blue)'][i]}/>
      <text x="40" y={112+i*30}>{s}</text>
      <text x="330" y={112+i*30} textAnchor="end">{[32-4*x,5*x,10-x][i]} 克</text>
    </g>)}
  </Frame>
}

function Oxides({x}:{x:number}){
  return <Frame label={'两份样品各含 '+x+' 克碳。一氧化碳每个分子含一个氧原子，二氧化碳每个分子含两个。'}>
    {[90,270].map((cx,i)=><g key={cx}>
      <text x={cx} y="29" textAnchor="middle">{i?'二氧化碳':'一氧化碳'}</text>
      {(i?[-36,0,36]:[0,36]).map(dx=><g key={dx}>
        <circle cx={cx+dx-(i?0:18)} cy="84" r="18" fill={dx?'var(--work-blue)':'var(--brand)'}/>
        <text x={cx+dx-(i?0:18)} y="89" textAnchor="middle" style={{fill:dx?'#fff':'var(--surface)'}}>{dx?'O':'C'}</text>
      </g>)}
      <text x={cx} y="142" textAnchor="middle">含碳 {x} 克</text>
      <text x={cx} y="168" textAnchor="middle">共 {Number((x*(i?11:7)/3).toFixed(2))} 克</text>
    </g>)}
  </Frame>
}

function Molecules({n}:{n:number}){
  return <Frame label={n+' 组分子重组前后均有 '+4*n+' 个氢原子和 '+2*n+' 个氧原子'}>
    <text x="90" y="20" textAnchor="middle">重组前</text>
    <text x="270" y="20" textAnchor="middle">重组后</text>
    <path d="M180 9V156" className="guide"/>
    {Array.from({length:n},(_,i)=><g key={i} transform={'translate('+(43+90*(i%2))+' '+(42+33*Math.floor(i/2))+')'}>
      {[-29,-20,-7,2].map(dx=><circle key={dx} cx={dx} r="4.5" fill="var(--brand)"/>)}
      {[16,30].map(dx=><circle key={dx} cx={dx} r="7" fill="var(--work-blue)"/>)}
      {[163,197].map(dx=><g key={dx}>
        <circle cx={dx} r="7" fill="var(--work-blue)"/>
        <circle cx={dx-8} cy="8" r="4.5" fill="var(--brand)"/>
        <circle cx={dx+8} cy="8" r="4.5" fill="var(--brand)"/>
      </g>)}
    </g>)}
    <text x="180" y="180" textAnchor="middle">小球代表氢原子，大球代表氧原子</text>
  </Frame>
}

function Soda({n}:{n:number}){
  return <Frame label={'每个圆点代表一份二氧化碳，水中 '+(12-n)+' 份，空气中 '+n+' 份'}>
    <rect x="24" y="96" width="194" height="81" fill="var(--tint)"/>
    <path d="M24 86V177H218V86" stroke="currentColor" strokeWidth="2" fill="none"/>
    {Array.from({length:12},(_,i)=>{
      const j=i<n?i:i-n
      return <circle key={i} cx={49+(j%4)*48} cy={(i<n?22:113)+Math.floor(j/4)*24} r="6" fill="var(--brand)"/>
    })}
    <text x="235" y="46">空气中 {n} 份</text>
    <text x="235" y="142">水中 {12-n} 份</text>
  </Frame>
}

function CorrespondingAngles({angle}:{angle:number}){
  return <Frame label={'同位角分别为 80 度和 '+angle+' 度'}>
    <path d="M156 5 V187" stroke="currentColor" strokeWidth="2"/>
    {[80,angle].map((degrees,i)=>{
      const rad=(degrees-90)*Math.PI/180
      const dx=Math.cos(rad), dy=Math.sin(rad)
      const style=i?'second':'first'
      return <g key={i} transform={'translate(156 '+(49+90*i)+')'}>
        <line className={style} x1={-124*dx} y1={-124*dy} x2={124*dx} y2={124*dy}/>
        <path className={style} d={`M0 -25 A25 25 0 0 1 ${25*dx} ${25*dy}`}/>
        <text x="30" y="-26">{degrees}°</text>
      </g>
    })}
  </Frame>
}

function EnergyLedger({n}:{n:number}){
  return <Frame label={n+' 次下降，水获得 '+40*n+' 焦，容器和环境获得 '+10*n+' 焦'}>
    <text x="21" y="26">每行一次 · 每格 10 J</text>
    {Array.from({length:n},(_,i)=><g key={i}>
      {[0,1,2,3,4].map(j=><rect key={j} x={22+29*j} y={38+i*14} width="26" height="11" rx="2"
        fill={j===4?'var(--copper)':'var(--work-blue)'}/>)}
    </g>)}
    <rect x="191" y="58" width="15" height="15" fill="var(--work-blue)"/>
    <text x="214" y="71">水 · {40*n} J</text>
    <rect x="191" y="97" width="15" height="15" fill="var(--copper)"/>
    <text x="214" y="110">容器和环境</text>
    <text x="214" y="132">{10*n} J</text>
  </Frame>
}

function Alloy({tin}:{tin:number}){
  return <Frame label={'按质量分成 100 格，其中锡占 '+tin+' 格，铜占 '+(100-tin)+' 格'}>
    {Array.from({length:100},(_,i)=><rect key={i} rx="2" x={17+i%10*16} y={17+Math.floor(i/10)*16}
      width="14" height="14" fill={i<tin?'var(--work-blue)':'var(--copper)'}/>)}
    <text x="202" y="49">每格代表 2 g</text>
    <rect x="202" y="76" width="14" height="14" fill="var(--work-blue)"/>
    <text x="225" y="89">锡 · {tin} 格</text>
    <rect x="202" y="116" width="14" height="14" fill="var(--copper)"/>
    <text x="225" y="129">铜 · {100-tin} 格</text>
  </Frame>
}

function AreaBounds({r}:{r:number}){
  const u=r*10
  return <Frame label={'半径 '+r+' 厘米的圆位于两个正方形之间'}>
    <g transform="translate(96 96)">
      <rect x={-u} y={-u} width={2*u} height={2*u} className="first"/>
      <circle r={u} fill="none" stroke="currentColor" strokeWidth="2"/>
      <polygon points={[[-u,0],[0,u],[u,0],[0,-u]].join(' ')} className="second"/>
      <path d={'M-'+u+' 0H'+u+'M0 -'+u+'V'+u} className="guide"/>
      <path d={'M0 0H'+u} stroke="var(--copper)" strokeWidth="3"/>
    </g>
    <text x="194" y="53">半径 {r} cm</text>
    <text x="194" y="95">内框对角线 {2*r} cm</text>
    <text x="194" y="137">外框边长 {2*r} cm</text>
  </Frame>
}

function SeriesCells({n}:{n:number}){
  return <Frame label={n+' 节同向串联，电压共 '+1.5*n+' 伏'}>
    <text x="20" y="33">每一节从负极到正极增加 1.5 V</text>
    <path d={'M20 92h'+(n*50+20)} stroke="currentColor" strokeWidth="2"/>
    {Array.from({length:n},(_,i)=><g key={i} transform={'translate('+(30+i*50)+' 92)'}>
      <rect x="18" y="-14" width="14" height="28" fill="var(--bg)"/>
      <path d="M18 -14V14" className="second"/>
      <path d="M32 -25V25" className="first"/>
      <text x="8" y="-31">−</text><text x="27" y="-31">+</text>
      <text x="25" y="48" textAnchor="middle">{1.5*(i+1)}</text>
    </g>)}
    <text x="20" y="174">从左端算起的累计电压（V）</text>
  </Frame>
}

function CageFaces({p}:{p:number}){
  return <Frame label={'面数清单，五边形 '+p+' 个，六边形 '+(32-p)+' 个'}>
    {Array.from({length:32},(_,i)=>{
      const sides=i<p?5:6
      const vertices=Array.from({length:sides},(_,j)=>{
        const angle=2*Math.PI*j/sides
        return [14*Math.sin(angle),-14*Math.cos(angle)].join(',')
      })
      return <polygon key={i} transform={'translate('+(33+42*(i%8))+' '+(23+35*Math.floor(i/8))+')'}
        points={vertices.join(' ')} className={i<p?'first':'second'}/>
    })}
    <text x="180" y="172" textAnchor="middle">五边形 {p} 个　六边形 {32-p} 个</text>
  </Frame>
}

export default function WorkshopFigure({story,x}:{story:string;x:number}){
  switch(story){
    case 'bounds': return <AreaBounds r={x}/>
    case 'volta': return <SeriesCells n={x}/>
    case 'fullerene': return <CageFaces p={x}/>
    case 'xu': return <CorrespondingAngles angle={x}/>
    case 'joule': return <EnergyLedger n={x}/>
    case 'bronze': return <Alloy tin={x}/>
    case 'geometry': return <Lines x={x}/>
    case 'zhao': return <Tile a={x}/>
    case 'survey': return <Shadows x={x}/>
    case 'yang': return <Pascal n={x}/>
    case 'mozi': return <Rays x={x}/>
    case 'archimedes': return <Lever x={x}/>
    case 'incline': return <Slope t={x}/>
    case 'torricelli': return <Column h={x}/>
    case 'lavoisier': return <Copper x={x}/>
    case 'dalton': return <Oxides x={x}/>
    case 'avogadro': return <Molecules n={x}/>
    case 'soda': return <Soda n={x}/>
    default:return null
  }
}
