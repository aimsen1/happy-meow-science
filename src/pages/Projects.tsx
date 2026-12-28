import { useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, BookOpen, FlaskConical } from 'lucide-react'
import { projects, type Project } from '../data/projects'
import { animationTopics } from '../data/animationTopics'
import { FormulaText } from '../components/FormulaText'
import { catalog } from '../lib/catalog'
import { NotFound } from './NotFound'
import './projects.css'

const grades = ['7','8','9']
const gradeName=(n:number)=>['七','八','九'][n-7]+'年级'

function Directory(){
  const [params,setParams]=useSearchParams()
  const grade=grades.find(g=>g===params.get('grade'))??''
  const list=projects.filter(p=>!grade||String(p.grade)===grade).sort((a,b)=>a.grade-b.grade)
  return <section className="projects">
    <h1>生活里的数理化</h1>
    <p>先读表，再计算，最后改一个条件，看看结论还成立吗？</p>
    <div className="project-filters" role="group" aria-label="选择探究年级">
      {['',...grades].map(g=><button className="btn-outline" key={g} aria-pressed={grade===g}
        onClick={()=>setParams(g?{grade:g}:{},{replace:true})}>{g?gradeName(+g):'全部年级'}</button>)}
      <span aria-live="polite">{list.length} 个探究</span>
    </div>
    <div className="project-grid">{list.map(p=><Link key={p.id} to={'/projects/'+p.id+(grade?'?grade='+grade:'')}>
      <small>{gradeName(p.grade)} · {p.topic}</small>
      <h2>{p.title}</h2><p>{p.intro}</p><span>读数据 <ArrowRight size={16}/></span>
    </Link>)}</div>
  </section>
}

export function numericValue(input:string){
  const value=input.normalize('NFKC').trim().replaceAll('−','-')
  if(!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(value)) return null
  const number=Number(value)
  return Number.isFinite(number)?number:null
}

function ProjectLesson({p}:{p:Project}){
  const [params]=useSearchParams()
  const [choice,select]=useState<number>()
  const [draft,write]=useState('')
  const [checked,check]=useState(false)
  const [shown,show]=useState(false)
  const [note,edit]=useState('')
  const value=numericValue(draft)
  const correct=value!==null && Math.abs(value-p.expected)<1e-9
  const filter=params.get('grade')===String(p.grade)?'?grade='+p.grade:''
  const group=projects.filter(item=>item.grade===p.grade)
  const next=group[(group.indexOf(p)+1)%group.length]
  return <article className="projects">
    <Link to={'/projects'+filter} className="text-link"><ArrowLeft size={16}/> 回到生活探究</Link>
    <small>{gradeName(p.grade)} · {p.topic}</small>
    <h1>{p.title}</h1>
    <div className="project-layout">
      <aside className="project-evidence">
        <p>{p.intro}</p>
        <table><caption>观察记录 · 教学示例数据</caption>
          <thead><tr>{p.data[0].map(label=><th key={label} scope="col">{label}</th>)}</tr></thead>
          <tbody>{p.data.slice(1).map(([name,...cells])=><tr key={name}>
            <th scope="row">{name}</th>{cells.map((cell,i)=><td key={i}>{cell}</td>)}
          </tr>)}</tbody>
        </table>
        <small>草稿仅供本页使用。离开前可复制保存。</small>
      </aside>
      <div className="project-steps">
        <section>
          <h2>01　读表找依据</h2>
          <fieldset><legend>{p.ask}</legend>
            {p.options.map((option,i)=><button key={option} aria-pressed={choice===i} onClick={()=>select(i)}>
              <b>{'ABC'[i]}</b>{option}
            </button>)}
          </fieldset>
          {choice!==undefined&&<p role="status"><strong>{choice===p.correct?'选对了。':'再看看。'}</strong>{p.feedback[choice]}</p>}
        </section>
        <section>
          <h2>02　算出结果</h2>
          <form onSubmit={e=>{e.preventDefault();check(true);show(correct)}}>
            <label htmlFor="project-number">{p.problem}</label>
            <div><input id="project-number" value={draft} type="text" inputMode={p.expected<0?'text':'decimal'}
              onChange={e=>{write(e.target.value);check(false);show(false)}} placeholder="填写数值"/>
              <span>{p.unit}</span><button type="submit" className="btn-fill">核对结果</button></div>
          </form>
          {checked&&<p role="status">{value===null?'请填一个整数或小数，单位已给出。':correct?'结果正确！可对照计算过程检查单位。':'再算一次。'+p.hint}</p>}
          <button className="text-link" aria-expanded={shown} onClick={()=>show(!shown)}>{shown?'收起计算过程':'查看计算过程'}</button>
          {shown&&<p><FormulaText>{p.calculation}</FormulaText></p>}
        </section>
        <section>
          <h2>03　换个条件</h2>
          <label>{p.extend}<textarea placeholder="写下判断和理由，也可以先口答" value={note} rows={3} onChange={e=>edit(e.target.value)}/></label>
          <details><summary>对照参考解释</summary><p><FormulaText>{p.solution}</FormulaText></p></details>
        </section>
        <section>
          <h2>回到课本与实验</h2>
          <p>{p.explore}</p>
          <Link className="text-link" to={'/animations/'+p.lab}><FlaskConical size={16}/>{animationTopics[p.lab]}</Link>
          {p.lessons.map(([subject,number])=>{
            const row=catalog.find(item=>item.book.subject===subject && item.number===number)
            return row && <Link className="text-link" key={row.path} to={row.path}><BookOpen size={16}/>{row.label.split(' · ')[0]} · {row.section.title}</Link>
          })}
        </section>
        <Link className="btn-outline" to={'/projects/'+next.id+filter}>{next===group[0]?'回到本年级第一题':'下一题'} · {next.title}<ArrowRight size={16}/></Link>
      </div>
    </div>
  </article>
}

export default function Projects(){
  const {projectId}=useParams()
  if(!projectId) return <Directory/>
  const item=projects.find(p=>p.id===projectId)
  return item?<ProjectLesson key={item.id} p={item}/>:<NotFound/>
}
