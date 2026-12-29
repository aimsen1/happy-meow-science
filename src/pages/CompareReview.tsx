import { EssentialsPanel } from '../components/EssentialsPanel'
import { Link, useSearchParams } from 'react-router-dom'
import { RecallRound, type Card } from '../components/Recall'
import { catalog } from '../lib/catalog'
import { subjects } from '../data/subjects'
import { books } from '../data/books'

export const reviewChapters = books.flatMap(book=>book.chapters.map(chapter=>{
  const lessons=catalog.filter(r=>r.chapter===chapter)
  const deck:Card[] = lessons.flatMap(row=>
    (row.section.conceptComparisons ?? []).map(item=>({
      kind:row.number+' · '+row.section.title,
      prompt:item.check.question,
      answer:item.check.answer,
      detail:item.criterion,
      source:{path:row.path,title:row.section.title},
    })))
  return {book,chapter,deck,lessons,path:'/compare?subject='+book.subject+'&chapter='+chapter.number}
}))

export default function CompareReview(){
  const [params,setParams]=useSearchParams()
  const subject=subjects.find(s=>s.id===params.get('subject')) ?? subjects[0]
  const options=reviewChapters.filter(c=>c.book.subject===subject.id)
  const selected=options.find(c=>String(c.chapter.number)===params.get('chapter')) ?? options[0]
  const next=options[(options.indexOf(selected)+1)%options.length]
  const read=params.get('mode')==='read'
  const mode=read?'&mode=read':''
  return <section className="max-w-3xl mx-auto space-y-4">
    <Link className="text-link" to={'/subject/'+subject.id}>返回{subject.name}首页</Link>
    <h1 className="text-2xl font-bold">{read?'按章读必记':'易混概念复习'}</h1>
    {!read && <p>每章一轮。先说出判断依据，再核对答案。选「还要再练」的题可以在本轮结束后集中重练。</p>}
    <nav className="flex flex-wrap gap-2" aria-label="切换复习学科">
      {subjects.map(s=><Link key={s.id} to={'/compare?subject='+s.id+mode}
        className={s===subject?'btn-fill':'btn-outline'} aria-current={s===subject?'page':undefined}>{s.name}</Link>)}
    </nav>
    <label className="grid gap-2">选择章节
      <select className="w-full min-w-0 rounded-lg border p-2 bg-[var(--surface)]" value={selected.chapter.number}
        onChange={e=>setParams({subject:subject.id,chapter:e.target.value,...(read?{mode:'read'}:{})})}>
        {options.map(({chapter,book,deck})=><option key={chapter.number} value={chapter.number}>
          {book.title} · {chapter.number} {chapter.title}（{read?chapter.sections.length+' 节':deck.length+' 张'}）
        </option>)}
      </select>
    </label>
    {read ? <>
      <div className="volume-actions">
        <button type="button" className="btn-outline" onClick={()=>window.print()}>打印完整本章</button>
        <Link className="btn-fill" to={selected.path}>本章易混概念自测</Link>
      </div>
      <article className="chapter-sheet" key={selected.path}>
        <small>快乐喵 · {subject.name} · {selected.book.title}</small>
        <h2 className="text-xl font-bold">第 {selected.chapter.number} {subject.id==='chemistry'?'单元':'章'}　{selected.chapter.title}</h2>
        {selected.lessons.map(row=>row.essentials && <EssentialsPanel key={row.path} title={row.number+' '+row.section.title} check={row.check} prompt={row.prompt} items={row.essentials} path={row.path}/>)}
      </article>
      <div className="volume-actions">
        <Link className="btn-outline" to={selected.path}>读完了，练一轮</Link>
        <Link className="btn-fill" to={next.path+mode}>{next===options[0]?'回到第一章':'接着读'} · {next.chapter.title}</Link>
      </div>
    </> : <>
    <Link className="text-link" to={selected.path+'&mode=read'}>连读本章必记</Link>
    <small>切换章节或离开页面会结束本轮。可复制当前网址分享章节。</small>
    <section aria-label="章节自测" className="recall pt-4">
      <h2 className="px-4 pb-2 font-bold">{selected.chapter.title}</h2>
      <RecallRound key={selected.path} deck={selected.deck} next={next.path}/>
    </section>
    </>}
  </section>
}
