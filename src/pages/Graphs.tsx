import { GraphScene } from '../components/GraphScene'
import { useEffect, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { graphs, graphPath, rounded, ticks, type GraphCase } from '../data/graphs'
import { catalog } from '../lib/catalog'
import { useStudy } from '../hooks/useStudy'
import { updateStudy } from '../lib/study'
import { NotFound } from './NotFound'
import './projects.css'
import './graphs.css'

function Chart({g,a,b}:{g:GraphCase;a:number;b:number}){
  const xs=ticks(g)
  const ys=xs.map(g.value)
  const low=Math.min(0,...ys),high=Math.max(0,...ys)
  const X=(x:number)=>52+40*x
  const Y=(y:number)=>191-152*(y-low)/(high-low)
  const points=Array.from({length:(6-g.start)*20+1},(_,i)=>{
    const x=g.start+i/20
    return X(x)+','+Y(g.value(x))
  })
  return <svg className="pair-chart" viewBox="0 0 318 246" role="img"
    aria-label={g.x+'与'+g.y+'关系图，方块 A 和圆点 B 的坐标见下方读数，完整数值可展开数据表查看'}>
    <text x="12" y="21">{g.y} / {g.yu}</text>
    {[0,1,2,3,4].map(i=>{
      const y=low+(high-low)*i/4
      return <g key={i}>
        <path d={'M52 '+Y(y)+'h240'} stroke="#ccdedf"/>
        <text x="45" textAnchor="end" y={Y(y)+5}>{rounded(y)}</text>
      </g>
    })}
    {Array.from({length:7},(_,i)=><g key={i}>
      <path d={'M'+X(i)+' 39v152'} stroke="#ccdedf"/>
      <text x={X(i)} y="211" textAnchor="middle">{i}</text>
    </g>)}
    <path d={'M52 34v157M52 '+Y(0)+'h250'} stroke="#344a58" strokeWidth="1.6"/>
    <polyline points={points.join(' ')} stroke="#116961" fill="none" strokeWidth="3"/>
    {xs.map(i=><circle key={i} cx={X(i)} cy={Y(g.value(i))} r="3" fill="#116961"/>)}
    {[a,b].map((v,i)=>{
      const x=X(v),y=Y(g.value(v)),c=i?'#ad4116':'#254f9e'
      return <g key={i} fill={c}>
        <path d={'M52 '+y+'H'+x+'V191'} stroke={c} fill="none" strokeDasharray="4 3" strokeWidth="1.6"/>
        {i?<circle cx={x} cy={y} r="6"/>:<rect x={x-6} y={y-6} width="12" height="12"/>}
        <text x={x+10} y={y<60?y+19:y-10} fontWeight="bold" stroke="#f6fcfc" strokeWidth="5" paintOrder="stroke">{i?'B':'A'}</text>
      </g>
    })}
    <text x="292" y="236" textAnchor="end">{g.x} / {g.xu}</text>
  </svg>
}

function Measure({g,onSuccess}:{g:GraphCase;onSuccess:()=>void}){
  const [checked,check]=useState(false)
  const [a,setA]=useState(g.start),[b,setB]=useState(5)
  const diff=rounded(g.value(b)-g.value(a))
  return <section className="pair-box">
    <h2 id="graph-measure" tabIndex={-1}>2 · 移动两点，比较变化</h2>
    <p>先读任务，拖动滑块或按方向键。A 始终在 B 左侧。数据来自教学模型，示意图跟随 B 点变化。</p>
    <div className="pair-grid">
      <div><Chart g={g} a={a} b={b}/><GraphScene g={g} x={b}/></div>
      <div>
        <p><b>动手找点　</b>{g.mission}</p>
        {[a,b].map((v,i)=><label className="pair-control" key={i}>
          <b>{i?'● B':'■ A'}</b>　{v} {g.xu} → {rounded(g.value(v))} {g.yu}
          <input type="range" min={i?a+1:g.start} max={i?6:b-1} value={v}
            aria-label={(i?'B':'A')+' 点'+g.x} aria-valuetext={v+' '+g.xu}
            onChange={e=>{check(false);(i?setB:setA)(e.target.valueAsNumber)}}/>
        </label>)}
        <div className="pair-delta" role="status">
          {g.x}增加 {b-a} {g.xu}，{g.y}{diff===0?'不变':(diff>0?'增加 ':'减少 ')+Math.abs(diff)+' '+g.yu}。
          <br/>B 点计算　{g.calc(b)} ＝ {rounded(g.value(b))} {g.yu}
        </div>
        <div className="project-filters">
          <button className="btn-fill" onClick={()=>{check(true);if(g.matches(a,b))onSuccess()}}>检验两点</button>
          <button className="text-link" onClick={()=>{setA(g.start);setB(5);check(false)}}>重置两点</button>
        </div>
        <div role="status" className="pair-feedback">{checked&&(g.matches(a,b)?'找到了！'+g.conclusion:'再试一次。'+g.clue)}</div>
      </div>
    </div>
    <details><summary>展开逐点数据表</summary>
      <table><thead><tr><th>{g.x} / {g.xu}</th><th>{g.y} / {g.yu}</th></tr></thead>
        <tbody>{ticks(g).map(v=><tr key={v}><td>{v}</td><td>{rounded(g.value(v))}</td></tr>)}</tbody></table>
    </details>
    <p><b>读图要领　</b>{g.reasoning}</p>
  </section>
}

function Lesson({g}:{g:GraphCase}){
  const [choice,choose]=useState<number>()
  const [raw,edit]=useState('')
  const [answer,submit]=useState<number>()
  const [prompt,unit,result,hint,reason,trap,diagnosis]=g.transfer
  const [params]=useSearchParams()
  const step=params.get('step')
  useEffect(()=>{
    if(step==='measure'||step==='transfer'){
      const id=requestAnimationFrame(()=>document.getElementById('graph-'+step)?.focus())
      return ()=>cancelAnimationFrame(id)
    }
  },[step])
  const prior=useStudy().graphSteps??[]
  const passed=(step:string)=>prior.includes(g.id+'/'+step)
  function pass(step:string){
    const id=g.id+'/'+step
    updateStudy(s=>({graphSteps:[...new Set([...(s.graphSteps??[]),id])]}))
  }
  const next=graphs[(graphs.indexOf(g)+1)%graphs.length]
  return <article className="projects paired">
    <Link to="/graphs" className="text-link">← 数学与物理读图探究</Link>
    <small>{g.kind} · 本题已通过 {Number(passed('predict'))+Number(passed('transfer'))+Number(passed('measure'))} / 3</small>
    <h1>{g.title}</h1>
    <div className="pair-progress" aria-label="本题通过记录">
      {[['predict','预测'],['measure','找点'],['transfer','变式']].map(([id,label])=>
        <span key={id}>{label} · {passed(id)?'已通过':'待完成'}</span>)}
    </div>
    <section className="pair-box">
      <h2>1 · 先预测</h2><p>{g.setup}</p>
      <b>{g.question}</b>
      <div className="project-filters">{g.choices.map((label,i)=>
        <button key={i} className="btn-outline" aria-pressed={choice===i} onClick={()=>{
          choose(i)
          if(i===g.correct)pass('predict')
        }}>{label}</button>)}</div>
      <div role="status">{choice!==undefined&&<p className="pair-delta">
        <b>{choice===g.correct?'判断正确。':'再想一想。'}</b>{g.feedback[choice]}</p>}</div>
    </section>
    <Measure g={g} onSuccess={()=>pass('measure')}/>
    <section className="pair-box">
      <h2 id="graph-transfer" tabIndex={-1}>3 · 改变条件再算一次</h2><p>{prompt}</p>
      <details><summary>给我提示</summary>{hint}</details>
      <form onSubmit={e=>{
        e.preventDefault()
        const n=Number(raw.normalize('NFKC').trim())
        submit(n)
        if(n===result)pass('transfer')
      }}>
        <label><input required type="text" inputMode="decimal" aria-label="填写数值" placeholder="填数值" value={raw}
          onChange={e=>{edit(e.target.value);submit(undefined)}}/> {unit}</label>
        <button className="btn-fill" disabled={!raw.trim()}>核对答案</button>
      </form>
      <div role="status">{answer!==undefined&&<p className="pair-delta">
        {answer===result?'计算正确。'+reason:!Number.isFinite(answer)?'只需输入数值，单位已给出。':answer===trap?diagnosis:'还差一步。'+hint}
      </p>}</div>
      <details><summary>查看完整推理</summary>{reason} 答案为 {result} {unit}。</details>
    </section>
    <h2>回到教材</h2>
    <div className="project-filters">{catalog.filter(r=>r.book.subject==='math'?[g.math,g.extra].includes(r.number):r.book.subject==='physics'&&r.number===g.physics)
      .map(r=><Link className="btn-outline" key={r.path} to={r.path}>{r.book.subject==='math'?'数学':'物理'} {r.number} · {r.section.title}</Link>)}</div>
    <Link className="text-link" to={graphPath(next.id)}>下一题 · {next.title} →</Link>
  </article>
}

export default function Graphs(){
  const {id}=useParams()
  const [params,setParams]=useSearchParams()
  const done=useStudy().graphSteps??[]
  const mode=params.get('mode')
  if(id){
    const item=graphs.find(g=>g.id===id)
    return item?<Lesson key={id} g={item}/>:<NotFound/>
  }
  const count=(g:GraphCase)=>done.filter(key=>key.startsWith(g.id+'/')).length
  const visible=graphs.filter(g=>mode==='todo'?count(g)<3:mode==='inverse'?g.start===1:true)
  return <section className="projects paired">
    <h1>数学与物理读图探究</h1>
    <p>从坐标、单位和变化量读懂生活现象。预测、找点和变式各算一项，已通过 {done.length} / {graphs.length*3} 项。</p>
    <div className="project-filters">{[['','全部'],['inverse','反比例'],['todo','未完成']].map(([v,label])=>
      <button key={v} className="btn-outline" aria-pressed={(mode??'')===v} onClick={()=>setParams(v?{mode:v}:{})}>{label}</button>)}</div>
    {!visible.length&&<p>全部完成了！可以切回全部，任选一题复习。</p>}
    <div className="project-grid">{visible.map(g=><Link key={g.id} to={graphPath(g.id)}>
      <small>{g.kind} · 已通过 {count(g)} / 3</small><h2>{g.title}</h2>
      <p>{g.question}</p><b>{g.x} → {g.y}</b>
    </Link>)}</div>
  </section>
}
