import { LabNotes } from './LabNotes'
import { useState } from 'react'
import { models, round, type ModelId } from '../../data/physics/models'
import './measurement.css'

const teal='#0a776d', red='#b7492d', ink='#20404b'
const ticks=(n:number)=>Array.from({length:n},(_,i)=>i)
function Apparatus({id,x,y,z}:{id:ModelId;x:number;y:number;z:number}){
  if(id==='echo-lab'){
    const edge=62+x*2
    return <>
      <path d="M0 132H340V182H0" fill="#bfd7be"/>
      <path d={'M'+edge+' 132V28l14 -12 12 16 11 64 20 36'} fill="#738998"/>
      <rect x="14" y="62" width="29" height="51" rx="5" fill={ink}/>
      <path d="M27 70l13 6-13 6M25 95v9" stroke="white" strokeWidth="3" fill="none"/>
      <path d={'M44 75H'+edge+'l-8 -5m8 5 -8 5'} stroke={teal}/>
      <path d={'M'+edge+' 101H44l8 -5m-8 5 8 5'} stroke={red}/>
      <text x="12" y="32">发射 / 接收</text><text x="170" y="157" textAnchor="middle">反射面距离 {x} m</text>
      {ticks(3).map(i=><path key={i} d={'M'+(47+i*8)+' 55q9 19 0 36'} stroke={teal} fill="none" opacity={0.8-i*.2}/>)}
    </>
  }
  if(id==='pinhole-lab'){
    const a=180-2*x,b=180+2*y,h=2*z
    return <>
      <path d={'M180 35H'+b+'V155H180Z'} fill="#c6d9db"/>
      <path d="M10 95H330" stroke="#859ca7" strokeDasharray="4 4"/>
      <path d={'M'+a+' 75L'+b+' '+(95+h)} stroke={red}/>
      <path d={'M'+a+' 95H'+b} stroke={teal}/>
      <path d={'M'+a+' 95v-20l-4 6m4 -6 4 6M'+b+' 95v'+h+'l-3 -3m3 3 3 -3'} stroke={red} strokeWidth="3"/>
      <path d="M180 31V92M180 98V159" stroke={ink} strokeWidth="5"/>
      <text x={a} y="61" textAnchor="middle">物</text><text x={b} y="28" textAnchor="middle">屏</text>
      <text x="180" y="177" textAnchor="middle">小孔</text>
    </>
  }
  if(id==='spring-lab'){
    const end=62+5*z
    return <>
      <path d="M54 18H190M121 18v4" stroke={ink} strokeWidth="6"/>
      <polyline points={ticks(17).map(i=>(i===0||i===16?121:i%2?105:137)+','+(22+(end-22)*i/16)).join(' ')} stroke={teal} strokeWidth="2.5" fill="none"/>
      <path d="M65 62H208" stroke={ink} strokeDasharray="4 4"/>
      <path d={'M121 '+end+'H199l-7 -4v8l7 -4'} stroke={red}/>
      {x>0&&<rect x="97" y={end+2} width="48" height={12+4*x} rx="5" fill={ink}/>}
      <rect x="204" y="17" width="40" height="112" fill="#ffdc98"/>
      {ticks(21).map(i=><g key={i}><path d={'M204 '+(22+5*i)+'h'+(i%4?5:12)} stroke={ink}/>{i%4===0&&<text x="218" y={27+5*i}>{i}</text>}</g>)}
      <text x="252" y="35">cm</text><text x="170" y="176" textAnchor="middle">总长 {round(8+z)} cm</text>
    </>
  }
  if(id==='friction-lab')return <>
    <rect x="26" y="112" width="288" height="16" rx="3" fill="#adc4cb"/>
    {ticks(36).map(i=><path key={i} d={'M'+(26+i*8)+' 119l4 '+(-10*y)+' 4 '+10*y} stroke={ink} fill="none"/>)}
    <rect x="119" y={88-x} width="86" height={24+x} rx="5" fill="#edbb77"/>
    <path d="M162 22V58l-5 -8m5 8 5 -8" stroke={ink} strokeWidth="2"/>
    <path d={'M205 91h'+(12+7*z)+'l-6 -4m6 4 -6 4'} stroke={teal} strokeWidth="3"/>
    <path d={'M119 108h-'+(12+7*z)+'l6 -4m-6 4 6 4'} stroke={red} strokeWidth="3"/>
    <text x="172" y="39">压力 {x} N</text><text x="10" y="80">摩擦力</text><text x="247" y="72">拉力</text>
    <text x="170" y="156" textAnchor="middle">向右匀速　两水平力平衡</text>
  </>
  if(id==='pulley-lab')return <>
    <path d="M52 20H147" stroke={ink} strokeWidth="7"/>
    <circle cx="141" cy="85" r="31" fill="#a9cdd1" stroke={teal} strokeWidth="4"/>
    {ticks(6).map(i=><path key={i} transform={'rotate('+60*i+' 141 85)'} d="M141 85V57" stroke={teal} strokeWidth="3"/>)}
    <path d="M106 20V85a35 35 0 0 0 70 0V20l-5 7m5 -7 5 7" fill="none" stroke={red} strokeWidth="3"/>
    <path d="M141 85V129" stroke={ink} strokeWidth="5"/>
    <rect x="103" y="129" width="76" height="35" rx="4" fill="#edbb77"/>
    <text x="141" y="152" textAnchor="middle">{x} N</text>
    <text x="188" y="36">拉力 {(x+y)/2} N</text><text x="193" y="95">轮重 {y} N</text>
    <text x="193" y="151">总功 {x+y} J</text>
  </>
  if(id==='compass-lab')return <>
    <circle cx="126" cy="91" r="75" fill="white" stroke={ink} strokeWidth="4"/>
    {ticks(36).map(i=><path key={i} d={'M126 18v'+(i%3?5:9)} stroke={ink} transform={'rotate('+i*10+' 126 91)'}/>)}
    <text x="137" y="43" textAnchor="middle">北</text><text x="68" y="96">西</text><text x="171" y="96">东</text>
    <g transform={'rotate('+z+' 126 91)'}><path d="M126 34l-9 57h18Z" fill={red}/><path d="M126 148l-9 -57h18Z" fill={teal}/></g>
    <circle cx="126" cy="91" r="5" fill={ink}/>
    <path d="M126 3V179" stroke="#ad7139" strokeDasharray="5 4" strokeWidth="2"/>
    <text x="216" y="55">上方导线</text><text x="216" y="89">{x===0?'断电':x>0?'电流向北 ↑':'电流向南 ↓'}</text>
    <text x="216" y="127">红端为 N 极</text>
  </>
  const heat=id==='calorimetry-lab'
  const level=heat?z/42:z/2400
  return <>
    <path d="M42 35V146H171V35" stroke={ink} fill="white" strokeWidth="3"/>
    <rect x="44" y={heat?143-99*x:70} width="125" height={heat?99*x:73} fill={heat?'#9ed5e8':'#e7ddd4'}/>
    <path d="M64 21V132h10l6 -9 8 9 8 -9 8 9 8 -9 8 9 8 -9 8 9H149V21" stroke={red} fill="none" strokeWidth="4"/>
    <rect x="215" y="36" width="26" height="107" fill="white" stroke={ink}/>
    <rect x="217" y={141-level*103} width="22" height={level*103} fill={red}/>
    <text x="255" y="46">{heat?'42 ℃':'2400 J'}</text><text x="255" y="145">0</text>
    <text x="106" y="170" textAnchor="middle">{heat?'末温 '+round(20+z)+' ℃':'电阻 10 Ω'}</text>
    <text x="225" y="24" textAnchor="middle">{heat?'温升':'累计产热'}</text>
  </>
}

function Plot({id,x,y,rows}:{id:ModelId;x:number;y:number;rows:number[][]}){
  const [varyX,setVaryX]=useState(true)
  const m=models[id]
  const [variable,fixed]=varyX?[m.x,m.y]:[m.y,m.x]
  const constant=varyX?y:x
  const input=varyX?x:y
  const start=variable[2], end=variable[3]
  const value=(t:number)=>varyX?m.value(t,y):m.value(x,t)
  const samples=ticks(81).map(i=>start+(end-start)*i/80)
  const values=samples.map(value)
  const min=Math.min(0,...values),max=Math.max(0,...values)||1
  const X=(t:number)=>67+245*(t-start)/(end-start)
  const Y=(n:number)=>155-119*(n-min)/(max-min)
  const matches=rows.filter(row=>row[varyX?1:0]===constant)
  const unit=m.output[1]
  return <details className="phys-solve measure-plot">
    <summary>看变量关系图</summary>
    <div className="phys-links" role="group" aria-label="选择横轴">
      {[m.x,m.y].map(([label],i)=><button key={label} className={varyX===(i===0)?'btn-fill':'btn-outline'}
        aria-pressed={varyX===(i===0)} onClick={()=>setVaryX(i===0)}>横轴 · {label}</button>)}
    </div>
    <p>固定{fixed[0]} {constant} {fixed[1]}。实线是模型预测，空心圈是同条件记录（{matches.length} 组），实心点是当前值。</p>
    <svg viewBox="0 0 340 217" role="img" aria-label={variable[0]+'从'+start+'到'+end+'，'+m.output[0]+'从'+round(value(start))+'到'+round(value(end))+unit}>
      <text x="14" y="21">{m.output[0]} / {unit}</text>
      {[min,(min+max)/2,max].map(n=><g key={n}>
        <path d={'M67 '+Y(n)+'H312'} stroke="#a2b9bc" strokeDasharray="3 4"/>
        <text x="61" y={Y(n)+5} textAnchor="end">{round(n)}</text>
      </g>)}
      <path d={'M67 36V155M67 '+Y(0)+'H312'} stroke={ink} fill="none"/>
      {[start,round((start+end)/2),end].map(t=><text key={t} x={X(t)} y="177" textAnchor="middle">{t}</text>)}
      <text x="186" y="204" textAnchor="middle">{variable[0]}{variable[1]?' / '+variable[1]:''}</text>
      <polyline stroke={teal} strokeWidth="3" fill="none" points={samples.map((t,i)=>X(t)+','+Y(values[i])).join(' ')}/>
      {matches.map((row,i)=><circle key={i} cx={X(row[varyX?0:1])} cy={Y(row[2])} r="8" stroke={ink} strokeWidth="2" fill="white"/>)}
      <circle cx={X(input)} cy={Y(value(input))} r="5" fill={red}/>
    </svg>
    <p>当前点　{input} {variable[1]} → {round(value(input))} {unit}</p>
  </details>
}

export function createLab(id:ModelId){
  const model=models[id]
  const {x:a,y:b,output:[name,unit]}=model
  return function MeasurementLab(){
    const [x,setX]=useState<number>(a[5]),[y,setY]=useState<number>(b[5])
    const [rows,setRows]=useState<number[][]>([])
    const z=model.value(x,y)
    const last=rows[0]
    const changed=last && Number(last[0]!==x)+Number(last[1]!==y)
    const same=changed===0
    const delta=last&&round(z-last[2])
    return <div className="measurement">
      <div className="measure-grid">
        <div>
          <svg role="img" aria-label={'教学示意图，'+a[0]+x+a[1]+'，'+b[0]+y+b[1]+'，'+name+round(z)+unit} viewBox="0 0 340 182">
            <Apparatus id={id} x={x} y={y} z={z}/>
          </svg>
          <div className="measure-output" aria-live="polite">{name}　<b>{round(z)} {unit}</b></div>
        </div>
        <div>
          {[a,b].map(([title,u,min,max,step],i)=><label key={title}>{title}　<b>{i?y:x} {u}</b>
            <input type="range" aria-label={title} min={min} max={max} step={step} value={i?y:x}
              onChange={e=>(i?setY:setX)(e.currentTarget.valueAsNumber)}/>
          </label>)}
          <div className="phys-links">
            <button className="btn-fill" disabled={same} onClick={()=>setRows([[x,y,z],...rows].slice(0,8))}>记录读数</button>
            <button className="btn-outline" onClick={()=>{setX(a[5]);setY(b[5])}}>恢复参数</button>
          </div>
        </div>
      </div>
      <p className="measure-feedback" role="status">{!last?'先记录一组，再只改一个滑块。':same?'已记录当前参数，试着改变一项条件。':changed===2?'两项条件都变了。若要判断原因，请把其中一项调回上次的值。':
        '只改变了'+(x!==last[0]?a[0]:b[0])+'，'+name+(delta===0?'在显示精度下不变':(delta>0?'增加 ':'减少 ')+Math.abs(delta)+' '+unit)+'。'}</p>
      <Plot id={id} x={x} y={y} rows={rows}/>
      <p><b>教学模型　</b>{model.explanation}</p>
      {rows.length>0&&<>
        <table><caption>本次最近 8 组 · 最新在前</caption>
          <thead><tr>{[a,b,model.output].map(([title,u])=><th key={title}>{title}<br/>{u}</th>)}</tr></thead>
          <tbody>{rows.map((row,i)=><tr key={i}>{row.map((v,j)=><td key={j}>{round(v)}</td>)}</tr>)}</tbody>
        </table>
        <LabNotes id={id} headers={[a[0],b[0],name]} rows={rows.map(([x,y,z])=>[
          (x+' '+a[1]).trim(), (y+' '+b[1]).trim(), (round(z)+' '+unit).trim(),
        ])}/>
        <button className="text-link" onClick={()=>setRows([])}>清空本次记录</button>
      </>}
    </div>
  }
}
