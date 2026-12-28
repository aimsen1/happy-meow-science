import { useState } from 'react'
import { animationTopics } from '../../data/animationTopics'
import { labQuestions, type NoteId } from '../../data/labQuestions'
import './labNotes.css'

interface Props {
  id:NoteId
  headers:string[]
  rows:string[][]
}

function numeric(text:string){
  const parts=/^([+−-]?\d+(?:\.\d+)?)\s*(°|%|厘米|[a-zA-Z℃/·°()²³Ω]+)?$/.exec(text)
  return parts ? {value:Number(parts[1].replace('−','-')),unit:parts[2]??''}:null
}

export function difference(a:string,b:string){
  if(a===b) return '相同'
  const x=numeric(a),y=numeric(b)
  if(!x||!y||x.unit!==y.unit) return '不同'
  const delta=Number((y.value-x.value).toFixed(6))
  if(delta===0) return '相同'
  return (delta>0?'增加 ':'减少 ')+Math.abs(delta)+(x.unit==='%'?' 个百分点':x.unit)
}

// Rows are newest first. Keep one recent pair per changed input, ordered from older to newer.
export function controlledPairs(rows:string[][],inputCount:number) {
  const matches=new Map<number,[number,number]>()
  for(let newer=0;newer<rows.length;newer++){
    for(let older=newer+1;older<rows.length;older++){
      let changed=-1
      for(let col=0;col<inputCount;col++){
        if(difference(rows[older][col],rows[newer][col])==='相同') continue
        if(changed!==-1){changed=-2;break}
        changed=col
      }
      if(changed>=0 && !matches.has(changed)) matches.set(changed,[older,newer])
    }
    if(matches.size===inputCount) break
  }
  return matches
}

function describe(headers:string[],row:string[]){
  return headers.map((h,i)=>h+' '+row[i]).join('，')
}

function saveText(name:string,content:string){
  const url=URL.createObjectURL(new Blob(['\uFEFF',content],{type:'text/plain;charset=utf-8'}))
  const link=document.createElement('a')
  link.href=url
  link.download='快乐喵-'+name+'-实验报告.txt'
  document.body.appendChild(link)
  link.click()
  link.remove()
  window.setTimeout(()=>URL.revokeObjectURL(url),1000)
}

export function LabNotes({id,headers,rows}:Props){
  const [inputCount,question]=labQuestions[id]
  const [selected,select]=useState<[string[],string[]]>()
  const [draft,write]=useState('')
  const [opened,open]=useState(false)
  const unique=rows.filter((row,i)=>rows.findIndex(other=>JSON.stringify(other)===JSON.stringify(row))===i)
  const pair=selected ?? (unique.length>=2?[unique[1],unique[0]]:undefined)
  const matches=opened && inputCount>1 ? controlledPairs(unique,inputCount) : new Map<number,[number,number]>()
  const title=animationTopics[id]
  const labels=['甲','乙']
  const changes=pair?headers.map((_,i)=>difference(pair[0][i],pair[1][i])):[]
  const variables=headers.slice(0,inputCount).filter((_,i)=>changes[i]!=='相同')
  const summary=variables.length>1?'记录中有多项条件不同（'+variables.join('、')+'）。若要单独判断一项的影响，试着把其他条件调回相同值。':
    variables.length===1?'两组记录中，改变的条件是「'+variables[0]+'」。比较下方读数，再解释原因。':'两组记录中列出的条件相同。请检查是否还有未记录的条件或舍入误差。'
  const report=[
    '快乐喵 · '+title,'教学模拟读数，按页面显示精度记录。','探究问题：'+question,'',
    '本次记录（最新在前）',...rows.map((r,i)=>(i+1)+'. '+describe(headers,r)),
    ...(pair?['','两组对照（从甲到乙）',...pair.map((r,i)=>labels[i]+'：'+describe(headers,r)),
      summary,...headers.map((name,i)=>name+'：'+changes[i])]:[]),
    '','我的结论与依据',draft.trim()||'（待补充）',
  ].join('\r\n')
  function change(side:number,value:string){
    if(!pair) return
    const next=unique.find(row=>JSON.stringify(row)===value)
    if(!next) return
    select(side===0?[next,pair[1]]:[pair[0],next])
  }
  return <details className="lab-notes" onToggle={e=>open(e.currentTarget.open)}>
    <summary>比较两组数据 · 写实验报告</summary>
    {opened && <div className="lab-notes-body">
      <strong>{question}</strong>
      {pair ? <>
        <div className="lab-picks">{pair.map((row,i)=>{
          const current=JSON.stringify(row)
          const older=!unique.some(r=>JSON.stringify(r)===current)
          return <label key={i}>{labels[i]}组读数
            <select value={current} onChange={e=>change(i,e.target.value)}>
              {older && <option value={current}>已保留 · {describe(headers,row)}</option>}
              {unique.map((r,j)=><option key={j} value={JSON.stringify(r)} disabled={JSON.stringify(r)===JSON.stringify(pair[1-i])}>
                {j+1} · {describe(headers,r)}
              </option>)}
            </select>
          </label>
        })}</div>
        <div className="lab-notes-actions">
          <button className="text-link" onClick={()=>select([pair[1],pair[0]])}>交换甲乙</button>
          {selected && unique.length>1 && <button className="text-link" onClick={()=>select(undefined)}>改用最近两组</button>}
        </div>
        <p role="status">{summary}</p>
        {inputCount>1 && (variables.length>1 || unique.length>2) && <details className="lab-match">
          <summary>找只改变一项条件的记录</summary>
          <p>按表中列出的条件和显示精度比较。每项只推荐最近的一对，序号对应上面的读数选项。</p>
          <div className="lab-notes-actions">
            {headers.slice(0,inputCount).map((label,i)=>{
              const indices=matches.get(i)
              if(!indices) return <small key={label}>缺少只改变「{label}」的对照</small>
              const [older,newer]=indices
              return <button key={label} className="btn-outline" type="button"
                onClick={()=>select([unique[older],unique[newer]])}>
                只变{label} · {older+1} → {newer+1}
              </button>
            })}
          </div>
          {matches.size<inputCount && <p>补一组试试。以第一组为起点，保持其他条件不变，只调你想研究的一项，再记录。</p>}
          {draft.trim() && <p>切换对照会保留草稿，请核对结论中的条件和读数。</p>}
        </details>}
        <div className="lab-comparison">
          {headers.map((h,i)=><div key={h}>
            <b>{i<inputCount?'条件':'读数'} · {h}</b>
            <span>甲　{pair[0][i]}</span><span>乙　{pair[1][i]}</span>
            <em>{changes[i]}</em>
          </div>)}
        </div>
      </> : <p>先改变一项条件，再记录另一组不同的读数，就可以对照了。</p>}
      <label>我的结论与依据
        <textarea value={draft} rows={3} placeholder="我改变了……，保持……不变。甲、乙两组读数说明……"
          onChange={e=>{if(!selected && pair) select([pair[0],pair[1]]);write(e.target.value)}}/>
      </label>
      <div className="lab-notes-actions">
        <button className="btn-outline" onClick={()=>saveText(title,report)}>下载实验报告（TXT）</button>
        <small>清空记录或离开实验前请先下载。报告仅保存在你的设备上。</small>
      </div>
    </div>}
  </details>
}
