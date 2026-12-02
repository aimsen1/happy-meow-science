import { useState } from 'react'
import { BookOpen, Download, FileText, Search } from 'lucide-react'
import { Link, useSearchParams } from 'react-router-dom'
import { Dialog } from '../components/Dialog'
import { examPapers } from '../data/exams/papers'
import { examSourcePapers } from '../data/exams/sourcePapers'
import { subjects } from '../data/subjects'
import { examProvinces, examYears, type ExamPaper, type ExamPdf, type ExamRecord } from '../types/exams'
import type { SubjectId } from '../types/curriculum'
import './exams.css'

const names=Object.fromEntries(subjects.map(({id,name})=>[id,name]))
const allProvinces=Object.entries(examProvinces)
const publisherRegionNames:Record<string,string> = {
  beijing:'北京市',tianjin:'天津市',shanghai:'上海市',chongqing:'重庆市',
  neimenggu:'内蒙古',guangxi:'广西',ningxia:'宁夏',xinjiang:'新疆',heilongjiang:'黑龙江',
}
const sizeOf=(bytes:number)=>bytes>=1024*1024?(bytes/1024/1024).toFixed(1)+' MB':Math.ceil(bytes/1024)+' KB'
const pdfUrl=(pdf:ExamPdf)=>pdf.local?import.meta.env.BASE_URL+pdf.local:pdf.remote
const embedsPdf=(pdf:ExamPdf)=>Boolean(pdf.local)||pdf.embed
const downloadOnly=(pdf:ExamPdf)=>!pdf.local&&Boolean(pdf.downloadOnly)
const startAt=(pdf:ExamPdf,page:number)=>pdfUrl(pdf)+(page>1?'#page='+page:'')
const normalize=(value:string)=>value.normalize('NFKC').toLowerCase().replace(/\s+/g,'')

async function savePdf(pdf:ExamPdf,suggestedName:string) {
  const response=await fetch(pdfUrl(pdf),{referrerPolicy:'no-referrer'})
  if (!response.ok||!response.headers.get('content-type')?.includes('application/pdf')) throw new Error('PDF download failed')
  const objectUrl=URL.createObjectURL(await response.blob())
  const a=document.createElement('a')
  a.href=objectUrl
  a.download=suggestedName+'.pdf'
  document.body.append(a)
  a.click()
  a.remove()
  window.setTimeout(()=>URL.revokeObjectURL(objectUrl),30000)
}

function PdfDownload({pdf,name}:{pdf:ExamPdf;name:string}) {
  const [busy,setBusy]=useState(false)
  const [failed,setFailed]=useState(false)
  if (pdf.local) return <a className="btn-outline" href={pdfUrl(pdf)} download={name+'.pdf'}><Download size={16} aria-hidden="true"/>下载 PDF</a>
  if (downloadOnly(pdf)) return <a className="btn-outline" href={pdfUrl(pdf)} target="_blank" rel="noreferrer"><Download size={16} aria-hidden="true"/>下载 PDF</a>
  if (!pdf.cors||failed) return <a className="btn-outline" href={pdfUrl(pdf)} target="_blank" rel="noreferrer">
    <Download size={16} aria-hidden="true"/>打开 PDF 后保存
  </a>
  return <button type="button" className="btn-outline" disabled={busy} onClick={async()=>{
    setBusy(true)
    try { await savePdf(pdf,name) }
    catch { setFailed(true) }
    finally { setBusy(false) }
  }}><Download size={16} aria-hidden="true"/>{busy?'正在下载':'下载 PDF'}</button>
}

function PaperReader({paper,initialPage,close}:{paper:ExamPaper;initialPage:number;close:()=>void}) {
  const [page,setPage]=useState(initialPage)
  const [answers,setAnswers]=useState(false)
  const pdf=answers&&paper.answers?paper.answers:paper.pdf
  const fileName=paper.title+(answers?'参考答案':'')
  return <Dialog title={paper.title} close={close} wide>
    <p className="exam-reader-source">{paper.scope} · {pdf.pages} 页 · {sizeOf(pdf.bytes)} · {paper.source.label}</p>
    {(!downloadOnly(paper.pdf)||paper.answers)&&(paper.parts.length>1||paper.answers||paper.parts.some(part=>part.answerPage))&&
      <div className="volume-actions exam-paper-parts" aria-label="跳转到试题或答案">
        {paper.parts.map(part=><button key={part.subject} className="btn-outline" type="button" aria-pressed={!answers&&part.page===page} onClick={()=>{setAnswers(false);setPage(part.page)}}>{names[part.subject]}试题</button>)}
        {paper.parts.map(part=>part.answerPage?<button key={part.subject+'-answer'} className="btn-outline" type="button" aria-pressed={!answers&&part.answerPage===page} onClick={()=>{setAnswers(false);setPage(part.answerPage!)}}>{names[part.subject]}答案</button>:null)}
        {paper.answers&&<button className="btn-outline" type="button" aria-pressed={answers} onClick={()=>{setAnswers(true);setPage(1)}}>参考答案</button>}
      </div>}
    {downloadOnly(paper.pdf)&&paper.parts.some(part=>part.answerPage)&&<p className="exam-reader-source">
      {paper.parts.filter(part=>part.answerPage).map(part=>names[part.subject]+'参考答案从 PDF 第 '+part.answerPage+' 页起').join(' · ')}
    </p>}
    <div className="volume-actions exam-reader-actions">
      {!downloadOnly(pdf)&&<a className="btn-fill" href={startAt(pdf,page)} target="_blank" rel="noreferrer"><BookOpen size={16} aria-hidden="true"/>在新标签页打开 PDF</a>}
      <PdfDownload key={pdfUrl(pdf)} pdf={pdf} name={fileName}/>
      <a className="text-link" href={paper.source.url} target="_blank" rel="noreferrer">原始发布页</a>
    </div>
    {embedsPdf(pdf)?<iframe className="exam-pdf-frame" title={fileName+' PDF 预览'} src={startAt(pdf,page)} referrerPolicy="no-referrer"/>
      :<p className="pdf-note">{downloadOnly(pdf)?'原站提供 PDF 下载。保存文件后，可用设备上的 PDF 阅读器打开。':'这份文件可在新标签页查看或通过浏览器的 PDF 工具栏保存。'}</p>}
  </Dialog>
}

function SourceIndex({year,province,subject}:{year:string;province:string;subject:string}) {
  const region=allProvinces.find(([id])=>id===province)?.[1]
  const term=names[subject]
  const directory=new URL('https://topedu.ybep.com.cn/project/really_test.php')
  directory.searchParams.set('tp','z')
  if (year) directory.searchParams.set('left2',year)
  if (region&&province!=='xizang') directory.searchParams.set('left3',publisherRegionNames[province]??region+'省')
  if (term) directory.searchParams.set('left4',term)
  return <details className="exam-index">
    <summary>更多地区的原站目录</summary>
    <p>在原站选择{region??'地区'}，核对卷型和科目。原站的阅读与下载条件由发布方提供。</p>
    <div className="volume-actions">
      <a className="btn-outline" href={directory.href} target="_blank" rel="noreferrer">延边教育出版社真题目录</a>
      {(!province||province==='hubei')&&<a className="btn-outline" href="https://www.hbjyzy.com/jiuxia/zkzt/" target="_blank" rel="noreferrer">湖北中考试卷目录</a>}
      {(!province||province==='jiangxi')&&(!year||year==='2026')&&<a className="btn-outline" href="https://tidenews.com.cn/tmh_news.html?id=6a3509abc077dd0001ba064a" target="_blank" rel="noreferrer">2026 江西试卷图集</a>}
      {[...examYears].map(item=><a className="btn-outline" key={item} href={'https://kaosj.com/topics/'+item+'-zhongkao/'} target="_blank" rel="noreferrer">{item} 年各地试题专题</a>)}
    </div>
  </details>
}

export function ExamLibrary() {
  const [params,setParams]=useSearchParams()
  const subject=params.get('subject')??'', year=params.get('year')??'', province=params.get('province')??'', q=params.get('q')??''
  const term=normalize(q)
  const matches=(paper:ExamRecord, paperSubjects:readonly SubjectId[])=>
    (!province||paper.province===province)&&(!year||String(paper.year)===year)&&
    (!subject||paperSubjects.some(value=>value===subject))&&
    (!term||normalize([paper.title,examProvinces[paper.province],paper.scope,...paperSubjects.map(value=>names[value])].join(' ')).includes(term))
  const rows=examPapers.filter(paper=>matches(paper,paper.parts.map(part=>part.subject)))
  const sourceRows=examSourcePapers.filter(paper=>matches(paper,[paper.subject]))
  const selected=examPapers.find(paper=>paper.id===params.get('paper'))
  const regionCount=new Set(examPapers.map(paper=>paper.province)).size
  function update(key:string,value:string,replace=true) {
    const next=new URLSearchParams(params)
    if(value) next.set(key,value)
    else next.delete(key)
    setParams(next,{replace})
  }
  return <section className="exam-library">
    <div className="exam-hero">
      <div><Link className="text-link" to="/">学习首页</Link><h1>中考真题</h1>
        <p>{examYears.at(-1)}–{examYears[0]} 年数学、物理、化学试卷</p></div>
      <div className="exam-library-count"><FileText size={26} aria-hidden="true"/>
        <div><strong>{examPapers.length} 份已核验 PDF</strong><small>覆盖 {regionCount} 个省级地区</small></div></div>
    </div>
    <div className="exam-filters" role="search" aria-label="筛选中考真题">
      <label>年份<select value={year} onChange={e=>update('year',e.target.value)}>
        <option value="">全部年份</option>{examYears.map(item=><option key={item} value={item}>{item} 年</option>)}
      </select></label>
      <label>省级地区<select value={province} onChange={e=>update('province',e.target.value)}>
        <option value="">全部地区</option>{allProvinces.map(([id,label])=><option key={id} value={id}>{label}</option>)}
      </select></label>
      <label>科目<select value={subject} onChange={e=>update('subject',e.target.value)}>
        <option value="">数理化全部</option>{subjects.map(item=><option key={item.id} value={item.id}>{item.name}</option>)}
      </select></label>
      <label>关键词<span className="exam-find"><Search size={17} aria-hidden="true"/><input type="search" value={q} placeholder="例如 福建、数学、市统考" onChange={e=>update('q',e.target.value)}/></span></label>
    </div>
    <div className="exam-results-title"><h2>试卷 PDF</h2><span aria-live="polite">{rows.length} 份符合条件</span></div>
    {rows.length===0&&sourceRows.length===0&&<div className="exam-empty">
      <h3>当前筛选暂无已核验的 PDF</h3><p>可换个年份或科目，也可以查看下面的原站目录。</p>
      <button className="btn-outline" type="button" onClick={()=>setParams({},{replace:true})}>清除筛选</button>
    </div>}
    {rows.length===0&&sourceRows.length>0&&<p className="exam-paper-source">当前筛选可查看下方的原站试卷。</p>}
    <div className="exam-grid">{rows.map(paper=>{
      const start=paper.parts.find(part=>part.subject===subject)?.page??paper.parts[0].page
      const fileOnly=downloadOnly(paper.pdf)
      return <article className="exam-paper" key={paper.id}>
        <div className="exam-paper-heading"><span className="exam-paper-icon"><FileText size={23} aria-hidden="true"/></span>
          <div><p className="exam-paper-kicker">{paper.year} 年 · {examProvinces[paper.province]} · {paper.scope}</p><h3>{paper.title}</h3></div></div>
        <p className="exam-paper-subjects">{paper.parts.map(part=>names[part.subject]).join('、')} · {paper.edition}{paper.answers||paper.parts.some(part=>part.answerPage)?' · 附参考答案':''}</p>
        {paper.note&&<p className="exam-paper-note">{paper.note}</p>}
        <p className="exam-paper-source">{paper.pdf.pages} 页 · {sizeOf(paper.pdf.bytes)} · {paper.source.label}</p>
        <div className="volume-actions">
          <button className="btn-fill" type="button" aria-label={(fileOnly?'查看卷册 ':'在线查看 ')+paper.title} onClick={()=>update('paper',paper.id,false)}><BookOpen size={16} aria-hidden="true"/>{fileOnly?'查看卷册':embedsPdf(paper.pdf)?'站内预览':'在线查看'}</button>
          <a className="text-link" href={startAt(paper.pdf,start)} target="_blank" rel="noreferrer">{fileOnly?'下载 PDF':'打开 PDF'}</a>
        </div>
      </article>
    })}</div>
    {sourceRows.length>0&&<section className="exam-source-papers" aria-labelledby="source-exams-heading">
      <div className="exam-results-title"><h2 id="source-exams-heading">原站试卷</h2><span>{sourceRows.length} 份符合条件</span></div>
      <div className="exam-grid">{sourceRows.map(paper=><article className="exam-paper" key={paper.id}>
        <div className="exam-paper-heading"><span className="exam-paper-icon"><BookOpen size={23} aria-hidden="true"/></span>
          <div><p className="exam-paper-kicker">{paper.year} 年 · {examProvinces[paper.province]} · {paper.scope}</p><h3>{paper.title}</h3></div></div>
        <p className="exam-paper-subjects">{names[paper.subject]} · {paper.format}</p>
        <p className="exam-paper-source">{paper.source.label}</p>
        <div className="volume-actions"><a className="btn-outline" href={paper.source.url} target="_blank" rel="noreferrer">在原站查看试卷</a></div>
      </article>)}</div>
    </section>}
    <SourceIndex year={year} province={province} subject={subject}/>
    {selected&&<PaperReader key={selected.id} paper={selected}
      initialPage={selected.parts.find(part=>part.subject===subject)?.page??selected.parts[0].page}
      close={()=>update('paper','')}/>}
  </section>
}
