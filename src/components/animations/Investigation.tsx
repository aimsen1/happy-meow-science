import { useState, type ReactNode } from 'react'
import type { NoteId } from '../../data/labQuestions'
import { LabLog, LabReadings } from './MeasurementLab'

type Props = {
  id: NoteId
  title: string
  headers: string[]
  row: string[]
  scene: ReactNode
  children: ReactNode
  question: string
  answer: string
}

export function Investigation({id,title,headers,row,scene,children,question,answer}: Props) {
  const [rows,setRows] = useState<string[][]>([])
  const duplicate = rows.some(previous => previous.every((v,i) => v === row[i]))
  return <div className="measurement-lab">
    <div className="measurement-layout">
      <div>{scene}</div>
      <div className="measurement-controls">
        {children}
        <div className="volume-actions measurement-toolbar">
          <button className="btn-fill" disabled={duplicate} onClick={()=>setRows([row,...rows].slice(0,8))}>
            {duplicate ? '已记录这组数据' : '记录这组数据'}
          </button>
          <button className="btn-outline" disabled={!rows.length} onClick={()=>setRows([])}>清空记录</button>
        </div>
        <small>保留最近 8 组，离开前可下载实验报告。</small>
      </div>
    </div>
    <LabReadings entries={headers.map((h,i)=>[h,row[i]])}/>
    <details className="my-3"><summary className="cursor-pointer font-bold">想一想 · {question}</summary><p>{answer}</p></details>
    <LabLog id={id} caption={title} headers={headers} rows={rows}/>
  </div>
}
