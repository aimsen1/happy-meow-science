import { Link, useSearchParams } from 'react-router-dom'
import { FormulaText } from '../components/FormulaText'
import { ChemicalEquation, chemicalText } from '../components/ChemicalEquation'
import { SubstanceImageButton, SubstanceImageDialog } from '../components/SubstanceImages'
import { equipmentDrawings } from '../components/chemistryFigures/Equipment'
import { equipment, equipmentGroups } from '../data/chemistry/equipment'
import { reactions, reactionThemes, reactionTypes } from '../data/chemistry/reactionBook'
import { substances, substanceTypes } from '../data/chemistry/substances'
import { ChemLessonLink, ChemistryResourceFrame, matchesChem } from './ChemistryResourceFrame'

function useRefinements() {
  const [params,setParams]=useSearchParams()
  const update=(key:string,value:string)=>{
    const next=new URLSearchParams(params)
    if(value) next.set(key,value)
    else next.delete(key)
    setParams(next,{replace:true})
  }
  return {params,update,clear:()=>setParams({},{replace:true})}
}

function Search({ value, change, hint }: {value:string;change:(value:string)=>void;hint:string}) {
  return <label>关键词<input type="search" value={value} onChange={e=>change(e.target.value)} placeholder={hint}/></label>
}

function Filter({ title,value,change,options }: {
  title:string; value:string; change:(value:string)=>void; options:readonly (readonly [string,string])[];
}) {
  return <label>{title}<select value={value} onChange={e=>change(e.target.value)}>
    <option value="">全部</option>{options.map(([id,label])=><option key={id} value={id}>{label}</option>)}
  </select></label>
}

function Empty({ clear }: {clear:()=>void}) {
  return <p className="module-empty">没有匹配的条目。<button className="text-link" onClick={clear}>清除筛选</button></p>
}

export function ChemistryEquations() {
  const {params,update,clear}=useRefinements()
  const type=params.get('type')??'', theme=params.get('theme')??'', q=params.get('q')??'', scope=params.get('scope')??''
  const rows=reactions.filter(([,title,category,topic,formula,conditions,observation,why,,application,extension])=>
    (!type||type===category)&&(!theme||theme===topic)
    &&(!scope||(scope==='extension')===Boolean(extension))
    &&matchesChem(q,title,formula,conditions,observation,why,application,reactionTypes[category],reactionThemes[topic]))
  return <ChemistryResourceFrame resource="equations">
    <div className="practice-filters">
      <Filter title="基本反应类型" value={type} change={value=>update('type',value)} options={Object.entries(reactionTypes)}/>
      <Filter title="课内主题" value={theme} change={value=>update('theme',value)} options={Object.entries(reactionThemes)}/>
      <Filter title="学习范围" value={scope} change={value=>update('scope',value)} options={[[ 'core','课内复习'],['extension','同主题拓展']]}/>
      <Search value={q} change={value=>update('q',value)} hint="如 铜、CaCO3、中和"/>
      <small aria-live="polite">共 {rows.length} 条</small>
    </div>
    <details className="guided-example"><summary>怎样读方程式</summary>
      <p>等号左边写反应物，右边写生成物，两边各种原子的数目分别相等。等号上方可写点燃、加热、通电或催化剂。配平时改化学式前的系数。符合教材约定时用 ↑ 标生成的气体、↓ 标生成的沉淀。</p>
      <p>按人教版单元顺序编排。标有「同主题拓展」的条目用于比较现象或联系实际。<a className="text-link" href="https://www.pep.com.cn/products/jc/czjks/201510/t20151026_1250692.shtml" target="_blank" rel="noreferrer">上册目录</a> · <a className="text-link" href="https://www.pep.com.cn/products/jc/czjks/201510/t20151026_1250711.shtml" target="_blank" rel="noreferrer">下册目录</a></p>
    </details>
    <div className="chem-card-grid">{rows.map(([id,title,category,topic,equation,conditions,observation,why,lesson,application,extension])=>
      <article key={id} className="book-volume chem-card">
        <h2>{title}</h2><small className="chem-badge">{reactionTypes[category]}</small><small>{reactionThemes[topic]}</small>
        {extension&&<small className="chem-scope"> · 同主题拓展</small>}
        <ChemicalEquation id={id} equation={equation} conditions={conditions}/>
        <dl className="chem-props">
          <dt>反应条件</dt><dd>{conditions}</dd>
          <dt>实验现象</dt><dd><FormulaText>{observation}</FormulaText></dd>
          <dt>用途与联系</dt><dd>{application}</dd>
          <dt>理解要点</dt><dd><FormulaText>{why}</FormulaText></dd>
        </dl>
        <ChemLessonLink lesson={lesson}/>
      </article>)}</div>
    {!rows.length&&<Empty clear={clear}/>}
  </ChemistryResourceFrame>
}

export function ChemistrySubstances() {
  const {params,update,clear}=useRefinements()
  const q=params.get('q')??'', kind=params.get('type')??''
  const selected=substances.find(([id])=>id===params.get('image'))
  const rows=substances.filter(([,category,formula,name,properties,use,distinction])=>
    (!kind||kind===category)&&matchesChem(q,category,formula,name,properties,use,distinction))
  return <ChemistryResourceFrame resource="substances">
    <div className="practice-filters">
      <Filter title="物质类别" value={kind} change={value=>update('type',value)} options={substanceTypes.map(name=>[name,name])}/>
      <Search value={q} change={value=>update('q',value)} hint="如 石灰水、NaCl、石墨"/>
      <small aria-live="polite">共 {rows.length} 种</small>
    </div>
    <div className="chem-card-grid">{rows.map(substance=>{
      const [id,category,formula,name,properties,use,distinction,lesson]=substance
      return <article key={id} className="book-volume chem-card">
        <SubstanceImageButton substance={substance} open={()=>update('image',id)}/>
        <h2>{name}</h2><small className="chem-badge">{category}</small>
        <p className="chem-equation">{category==='生活材料'&&<small>主要组成 </small>}<FormulaText>{chemicalText(formula)}</FormulaText></p>
        <dl className="chem-props"><dt>性质</dt><dd>{properties}</dd><dt>用途</dt><dd>{use}</dd>
          <dt>识别与辨析</dt><dd>{distinction}</dd></dl>
        <ChemLessonLink lesson={lesson}/>
      </article>
    })}</div>
    {!rows.length&&<Empty clear={clear}/>}
    <p className="chem-reference-note">按教材知识分类，含日常材料对照。<Link className="text-link" to="/subject/chemistry/explore/life">在生活照片里找这些物质</Link></p>
    {selected&&<SubstanceImageDialog substance={selected} close={()=>update('image','')}/>}
  </ChemistryResourceFrame>
}

export function ChemistryEquipment() {
  const {params,update,clear}=useRefinements()
  const q=params.get('q')??'', kind=params.get('type')??''
  const rows=equipment.filter(([,category,name,use,method,caution])=>
    (!kind||kind===category)&&matchesChem(q,category,name,use,method,caution))
  return <ChemistryResourceFrame resource="equipment">
    <div className="practice-filters">
      <Filter title="器材类型" value={kind} change={value=>update('type',value)} options={equipmentGroups.map(name=>[name,name])}/>
      <Search value={q} change={value=>update('q',value)} hint="如 量筒、引流、加热"/>
      <small aria-live="polite">共 {rows.length} 件</small>
    </div>
    <div className="chem-card-grid">{rows.map(([id,category,name,use,method,caution,lesson])=>
      <article key={id} className="book-volume chem-card">
        <h2>{name}</h2><small className="chem-badge">{category}</small>
        <figure className="math-figure chem-figure"><svg viewBox="0 0 384 184" role="img" aria-label={name+'示意图'}>{equipmentDrawings[id]}</svg></figure>
        <dl className="chem-props"><dt>用途</dt><dd>{use}</dd><dt>怎么用</dt><dd>{method}</dd>
          <dt>注意事项</dt><dd>{caution}</dd></dl>
        <ChemLessonLink lesson={lesson}/>
      </article>)}</div>
    {!rows.length&&<Empty clear={clear}/>}
    <p className="chem-reference-note"><a className="text-link" target="_blank" rel="noreferrer" href="https://www.acs.org/education/policies/middle-and-high-school-chemistry/classroom-and-lab-facilities/safety-equipment.html">美国化学会 · 学校化学实验室器材与安全</a></p>
  </ChemistryResourceFrame>
}
