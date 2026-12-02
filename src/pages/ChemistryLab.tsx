import { useState, type ReactNode } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { FormulaText } from '../components/FormulaText'
import {
  filterStep, freshFilter, indicatorResult, labs, mediumNames, metalNames, metalResult, samples,
  soluteNames, solutionResult, temperatures,
  type FilterAction, type LabId, type Medium, type Metal, type Sample, type Solute, type Temperature,
} from '../data/chemistry/labModel'
import { chemistryResourcePath } from '../data/chemistry/resourceLinks'
import { ChemLessonLink, ChemistryResourceFrame } from './ChemistryResourceFrame'

const ids = Object.keys(labs) as LabId[]
const one = (amount:number) => Number(amount.toFixed(1))
const grams = (amount:number) => one(amount)+' g'

type RecordResult = (setup:string,result:string) => void
interface ExperimentProps { record:RecordResult }

function Range({label,value,min,max,unit,onChange,disabled}:{
  label:string; value:number; min:number; max:number; unit:string; onChange:(value:number)=>void; disabled?:boolean
}) {
  return <label><span>{label} <b>{value} {unit}</b></span>
    <input type="range" min={min} max={max} value={value} disabled={disabled} onChange={event=>onChange(Number(event.target.value))}/>
  </label>
}

function Select<T extends string>({label,value,options,onChange}:{
  label:string; value:T; options:Record<T,string>; onChange:(value:T)=>void
}) {
  return <label>{label}<select value={value} onChange={event=>onChange(event.target.value as T)}>
    {Object.entries<string>(options).map(([id,title])=><option key={id} value={id}>{title}</option>)}
  </select></label>
}

function Bench({controls,diagram,note,metrics,record,children}:{
  controls:ReactNode; diagram:ReactNode; note:string; metrics:readonly (readonly [string,string])[]; record?:()=>void; children?:ReactNode
}) {
  return <div className="chem-lab-layout">
    <article className="book-volume chem-card"><h2>操作面板</h2>{controls}</article>
    <article className="book-volume chem-card">
      <h2>观察台</h2>{diagram}
      <p className="chem-lab-observation" role="status">{note}</p>
      <dl className="chem-lab-metrics">{metrics.map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
      {children}
      <button type="button" className="btn-outline" onClick={record} disabled={!record}>记入实验记录</button>
    </article>
  </div>
}

function Scene({label,children}:{label:string; children:ReactNode}) {
  return <svg className="chem-lab-scene" viewBox="0 0 400 230" role="img" aria-label={label}>{children}</svg>
}

function Beaker({x=110,y=45,level,color,children}:{x?:number; y?:number; level:number; color:string; children?:ReactNode}) {
  const surface=130-level
  return <g transform={'translate('+x+' '+y+')'}>
    {level>0&&<path className="bench-liquid" d={'M16 '+surface+' H163 V117 Q163 128 152 128 H27 Q16 128 16 117 Z'} fill={color}/>}
    {children}
    <path d="M3 5H174M13 5V117Q13 132 28 132H151Q166 132 166 117V5M139 39H163M144 63H163M139 87H163M144 111H163"
      fill="none" stroke="#63818b" strokeWidth="2.5" strokeLinecap="round"/>
  </g>
}

function Solid({count,color}:{count:number; color:string}) {
  return <g fill={color} stroke={color} opacity=".9">
    {Array.from({length:count},(_,index)=><path key={index} d="M0 2l4-4 5 5-4 4z" transform={'translate('+(25+(index*31)%126)+' '+(121-Math.floor(index/7)*6)+')'}/>)}
  </g>
}

function IndicatorBench({record}:ExperimentProps) {
  const [sample,setSample]=useState<Sample>('vinegar')
  const [water,setWater]=useState(0)
  const [tested,setTested]=useState(false)
  const reading=indicatorResult(sample,water)
  const label=tested?reading.swatch:'尚未显色'
  return <Bench controls={<>
    <p>先选试样并预测颜色。滴加指示剂后，再试着改变加水量。</p>
    <div className="chem-lab-controls">
      <Select label="试样" value={sample} options={{vinegar:samples.vinegar.title,lemon:samples.lemon.title,water:samples.water.title,bicarbonate:samples.bicarbonate.title}}
        onChange={value=>{setSample(value);setWater(0);setTested(false)}}/>
      <Range label="加入的水" value={water} min={0} max={80} unit="mL" onChange={setWater}/>
    </div>
    <div className="chem-lab-buttons"><button className="btn-fill" type="button" onClick={()=>setTested(true)} disabled={tested}>滴加指示剂</button></div>
    <p className="chem-reference-note">每组初始试样为 20 mL。颜色与 pH 是教学近似值，实际天然指示剂的颜色还会受浓度和光线影响。</p>
  </>} diagram={<Scene label={samples[sample].title+'，'+label}>
    <title>指示剂比色模拟</title>
    <Beaker level={30+water*.66} color={tested?reading.color:'#c7e0e5'}/>
    {tested&&<path d="M202 22Q191 36 202 39Q213 36 202 22" fill={reading.color}/>}
    <text x="200" y="206">{label}</text>
  </Scene>} note={tested?'显色为'+reading.swatch+'。稀释后可与初始颜色和 pH 比较。':'暂未滴加指示剂。先预测试样可能呈现的颜色。'}
  metrics={tested?[['显色',reading.swatch],['酸碱性',reading.kind],['模拟 pH','约 '+reading.pH.toFixed(1)]]:[['当前体积',20+water+' mL']]}
  record={tested?()=>record(samples[sample].title+'，加水 '+water+' mL',reading.swatch+'，'+reading.kind+'，模拟 pH 约 '+reading.pH.toFixed(1)):undefined}/>
}

function SolutionBench({record}:ExperimentProps) {
  const [solute,setSolute]=useState<Solute>('sugar')
  const [water,setWater]=useState(50)
  const [added,setAdded]=useState(140)
  const [temperature,setTemperature]=useState<Temperature>(60)
  const [mixed,setMixed]=useState(false)
  const reading=solutionResult(solute,water,added,temperature)
  const count=Math.min(20,Math.ceil((mixed?reading.solid:added)/7))
  return <Bench controls={<>
    <p>可先在高温下搅拌至平衡，然后降温，追踪杯底的固体。</p>
    <div className="chem-lab-controls">
      <Select label="溶质" value={solute} options={soluteNames} onChange={value=>{setSolute(value);setMixed(false)}}/>
      <Range label="水的质量" value={water} unit="g" min={20} max={100} onChange={value=>{setWater(value);setMixed(false)}}/>
      <Range label="加入的溶质" value={added} unit="g" min={0} max={160} onChange={value=>{setAdded(value);setMixed(false)}}/>
      <label>温度<select value={temperature} onChange={event=>setTemperature(Number(event.target.value) as Temperature)}>
        {temperatures.map(value=><option key={value} value={value}>{value} ℃</option>)}
      </select></label>
    </div>
    <div className="chem-lab-buttons"><button className="btn-fill" type="button" onClick={()=>setMixed(true)} disabled={mixed}>搅拌至平衡</button></div>
    <p className="chem-reference-note">用课堂近似溶解度计算平衡状态。搅拌后切换温度会显示新的平衡，液面高度和颗粒大小为示意。</p>
  </>} diagram={<Scene label={'烧杯里有'+grams(water)+'水，'+(mixed?'剩余固体 '+grams(reading.solid):'尚未计算溶解后的结果')}>
    <Beaker level={30+water*.55} color={mixed?'#aad5d0':'#c7e0e5'}><Solid count={count} color="#8e795b"/></Beaker>
    <text x="200" y="206">{temperature} ℃ · {mixed?(reading.saturated?'已达饱和':'未达饱和'):'待搅拌'}</text>
  </Scene>} note={mixed?(reading.saturated?'已达这个温度下的溶解上限。改变温度，看看杯底固体是否增减。':'当前溶液未达该温度下的溶解上限。'):'选好条件后搅拌，观察有多少固体留在杯底。'}
  metrics={mixed?[['已溶解',grams(reading.dissolved)],['杯底固体',grams(reading.solid)],['溶质质量分数',one(reading.fraction)+'%'],['可溶上限',grams(reading.max)]]:[['加入的溶质',grams(added)]]}
  record={mixed?()=>record(grams(water)+' 水、'+grams(added)+' '+soluteNames[solute]+'，'+temperature+' ℃','已溶 '+grams(reading.dissolved)+'，固体 '+grams(reading.solid)+'，质量分数 '+one(reading.fraction)+'%'):undefined}/>
}

function FiltrationBench({record}:ExperimentProps) {
  const [bench,setBench]=useState(freshFilter)
  const [note,setNote]=useState('混合杯中有沙和已溶食盐。试着判断它们在过滤后各自去了哪里。')
  const water=bench.water-bench.evaporated
  const salt=solutionResult('salt',water,bench.salt,20)
  function act(action:FilterAction) {
    const result=filterStep(bench,action)
    setBench(result.bench)
    setNote(result.note)
  }
  return <Bench controls={<>
    <p>改变混合物的组成，按顺序布置装置。过滤后可以继续从滤液中分离食盐。</p>
    <div className="chem-lab-controls">
      <Range label="水" value={bench.water} min={60} max={100} unit="g" disabled={bench.filtered} onChange={value=>setBench({...bench,water:value})}/>
      <Range label="食盐" value={bench.salt} min={0} max={20} unit="g" disabled={bench.filtered} onChange={value=>setBench({...bench,salt:value})}/>
      <Range label="沙" value={bench.sand} min={0} max={20} unit="g" disabled={bench.filtered} onChange={value=>setBench({...bench,sand:value})}/>
    </div>
    <div className="chem-lab-buttons">
      <button className="btn-outline" type="button" onClick={()=>act({type:'funnel'})}>安放漏斗</button>
      <button className="btn-outline" type="button" onClick={()=>act({type:'paper'})}>铺好滤纸</button>
      <button className="btn-fill" type="button" onClick={()=>act({type:'pour'})}>倒入并过滤</button>
      <button className="btn-outline" type="button" onClick={()=>act({type:'evaporate',amount:20})}>模拟蒸发最多 20 g 水</button>
    </div>
    <p className="chem-reference-note">蒸发后按冷却回常温的状态计算；滤纸吸附、容器残留和飞溅忽略不计。</p>
  </>} diagram={<Scene label={'左边为混合杯，右边为接收杯。'+(bench.filtered?'过滤已完成。':'尚未过滤。')}>
    <Beaker x={20} y={94} level={bench.filtered?0:32+bench.water*.36} color="#d4bb8a">
      {!bench.filtered&&<Solid count={Math.ceil(bench.sand/2)} color="#92662e"/>}
    </Beaker>
    <Beaker x={204} y={94} level={bench.filtered?water*.56:0} color="#a4d3d6">
      {bench.filtered&&<Solid count={Math.ceil(salt.solid/1.4)} color="#9bafb3"/>}
    </Beaker>
    {bench.funnel&&<path d="M226 35H360L305 83V130L295 138V83Z" fill="none" stroke="#63818b" strokeWidth="2.5"/>}
    {bench.paper&&<path d="M241 39H345L300 81Z" fill={bench.filtered&&bench.sand?'#b68751':'#e9dbc3'} stroke="#95836c" strokeWidth="2"/>}
    {bench.filtered&&water>0&&bench.evaporated===0&&<path d="M300 141Q291 152 300 155Q309 152 300 141" className="bench-drop" fill="#6fb7be"/>}
    <text x="109" y="80">混合杯</text><text x="300" y="23">接收杯上方</text>
  </Scene>} note={note}
  metrics={bench.filtered?[['滤纸上的沙',grams(bench.sand)],['杯中剩余水',grams(water)],['仍溶在水中的盐',grams(salt.dissolved)],['析出的食盐',grams(salt.solid)],['已蒸发水',grams(bench.evaporated)]]:[['装置',bench.paper?'滤纸就绪':bench.funnel?'漏斗已安装':'待安装']]}
  record={bench.filtered?()=>record('初始水 '+grams(bench.water)+'、沙 '+grams(bench.sand)+'、盐 '+grams(bench.salt),'滤渣 '+grams(bench.sand)+'；已蒸发 '+grams(bench.evaporated)+' 水，析出 '+grams(salt.solid)+' 盐，仍溶解 '+grams(salt.dissolved)+' 盐'):undefined}/>
}

function MetalsBench({record}:ExperimentProps) {
  const [metal,setMetal]=useState<Metal>('iron')
  const [medium,setMedium]=useState<Medium>('copper-sulfate')
  const [pieces,setPieces]=useState(6)
  const [ions,setIons]=useState(8)
  const [placed,setPlaced]=useState(false)
  const [progress,setProgress]=useState(0)
  function restart() {setPlaced(false);setProgress(0)}
  const reading=metalResult(metal,medium,pieces,ions,progress)
  const end=reading.reaction&&reading.converted===Math.min(ions,pieces)
  const color=medium==='water'?'rgb(182 211 217)':reading.ion==='亚铁离子'
    ? 'rgb('+Math.round(190-14*reading.ions)+' '+Math.round(218-6*reading.ions)+' '+Math.round(192-2*reading.ions)+')'
    : 'rgb('+Math.round(210-15*reading.ions)+' '+Math.round(231-6*reading.ions)+' '+Math.round(231-4*reading.ions)+')'
  const note=!placed?'先预测现象，再把选定的金属放入烧杯。'
    : !reading.reaction?'这组对照在本模型中没有观察到置换。'
      : end?'有一种参与反应的物质已用尽。'
        : reading.converted?'金属上出现红棕色铜，溶液中可供置换的铜离子减少。':'开始分步观察，比较反应前后的固体与溶液。'
  return <Bench controls={<>
    <p>只换一种条件来做对照。液体改成水，或把铁片换成铜片，预测发生什么。</p>
    <div className="chem-lab-controls">
      <Select label="金属" value={metal} options={metalNames} onChange={value=>{setMetal(value);restart()}}/>
      <Select label="液体" value={medium} options={mediumNames} onChange={value=>{setMedium(value);restart()}}/>
      <Range label="金属初始模型粒子" value={pieces} min={1} max={10} unit="份" onChange={value=>{setPieces(value);restart()}}/>
      {medium==='copper-sulfate'&&<Range label="铜离子初始模型粒子" value={ions} min={1} max={10} unit="份" onChange={value=>{setIons(value);restart()}}/>}
    </div>
    <div className="chem-lab-buttons">
      <button type="button" className="btn-fill" onClick={()=>setPlaced(true)} disabled={placed}>放入金属</button>
      <button type="button" className="btn-outline" onClick={()=>setProgress(value=>value+1)} disabled={!placed||!reading.reaction||end}>推进一步</button>
      <button type="button" className="btn-outline" onClick={restart}>撤回金属并换新样</button>
    </div>
    <p className="chem-reference-note">“份”用于追踪粒子个数，颜色和反应速度仅作示意。这里只比较金属与铜离子的置换。</p>
  </>} diagram={<Scene label={placed?metalNames[metal]+'已放入，生成 '+reading.converted+' 份铜':'烧杯中为'+mediumNames[medium]}>
    <Beaker level={80} color={color}>
      {placed&&<g>
        <rect x="75" y="29" width="28" height={89-reading.converted*3} rx="5" fill={metal==='copper'?'#ba674c':'#849396'} stroke="#596e73" strokeWidth="1.5" transform="rotate(-8 90 73)"/>
        {Array.from({length:reading.converted},(_,index)=><circle className="bench-particle" key={index} cx={85+(index%3)*7} cy={68+index*4} r="4" fill="#b45935"/>)}
      </g>}
    </Beaker>
    <text x="200" y="206">{mediumNames[medium]}</text>
  </Scene>} note={note} metrics={[['剩余铜离子',reading.ions+' 份'],['置换出的铜',reading.converted+' 份'],[reading.ion+'（新生成）',reading.converted+' 份']]}
  record={placed?()=>record(metalNames[metal]+' + '+mediumNames[medium]+'，金属 '+pieces+' 份、铜离子 '+(medium==='water'?0:ions)+' 份','生成铜 '+reading.converted+' 份，剩余铜离子 '+reading.ions+' 份'):undefined}>
    {placed&&reading.reaction&&<p><FormulaText>{metal==='iron'?'$\\ce{Fe + Cu^2+ -> Fe^2+ + Cu}$':'$\\ce{Zn + Cu^2+ -> Zn^2+ + Cu}$'}</FormulaText></p>}
  </Bench>
}

const panels = {indicator:IndicatorBench,solubility:SolutionBench,filtration:FiltrationBench,metals:MetalsBench}
interface JournalRow { id:number; experiment:string; setup:string; result:string }

export function ChemistryLab() {
  const [params,setParams]=useSearchParams()
  const mode=ids.find(id=>id===params.get('experiment'))??ids[0]
  const [reset,setReset]=useState(0)
  const [journal,setJournal]=useState<JournalRow[]>([])
  const lab=labs[mode]
  const Panel=panels[mode]
  function record(setup:string,result:string) {
    setJournal(rows=>[...rows.slice(-11),{id:(rows.at(-1)?.id??0)+1,experiment:lab.title,setup,result}])
  }
  return <ChemistryResourceFrame resource="lab">
    <nav className="chem-lab-tabs" aria-label="选择实验">
      {ids.map(id=><button key={id} className="btn-outline" type="button" aria-pressed={mode===id} onClick={()=>setParams({experiment:id})}>{labs[id].title}</button>)}
    </nav>
    <div className="chem-lab-heading"><div><h2>{lab.title}</h2><p>{lab.description}</p></div>
      <button type="button" className="btn-outline" onClick={()=>setReset(value=>value+1)}>重置实验台</button>
    </div>
    <Panel key={mode+'-'+reset} record={record}/>
    <div className="volume-actions">
      <ChemLessonLink lesson={lab.lesson}/>
      <Link className="btn-outline" to={chemistryResourcePath('videos')+'?clip='+lab.video}>看相关实验实拍</Link>
    </div>
    <section className="book-volume chem-card chem-lab-journal">
      <h2>实验记录</h2>
      {journal.length>0?<><div className="chem-journal-scroll"><table><thead><tr><th scope="col">实验</th><th scope="col">条件</th><th scope="col">观察结果</th></tr></thead>
        <tbody>{journal.map(row=><tr key={row.id}><th scope="row">{row.experiment}</th><td>{row.setup}</td><td>{row.result}</td></tr>)}</tbody>
      </table></div><button className="btn-outline" type="button" onClick={()=>setJournal([])}>清空实验记录</button></>
      :<p>选一组条件完成操作，再点「记入实验记录」。改变一个条件后重复实验，比较两次结果。</p>}
      <p className="chem-reference-note">保留本次打开页面期间最近 12 组记录。</p>
    </section>
  </ChemistryResourceFrame>
}
