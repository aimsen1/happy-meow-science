import { useId, useMemo, useRef, useState } from 'react'
import { Search } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { searchSite } from '../lib/siteSearch'
import { FormulaText } from './FormulaText'

export function CatalogSearch() {
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(false)
  const [limit, setLimit] = useState(12)
  const input = useRef<HTMLInputElement>(null)
  const list = useRef<HTMLDivElement>(null)
  const listId = useId()
  const navigate = useNavigate()
  const results = useMemo(()=>searchSite(query),[query])
  const visible = results.slice(0,limit)
  const resultUnit = results.every(hit=>hit.lesson) ? ' 个小节' : ' 项'
  function close() { setQuery(''); setActive(false); setLimit(12) }
  return <div className="catalog-search" role="search" onBlur={e => {
    if (!e.currentTarget.contains(e.relatedTarget)) setActive(false)
  }} onKeyDown={e => {
    if (e.key === 'Escape') { input.current?.focus(); close() }
    if ((e.key==='ArrowDown'||e.key==='ArrowUp')&&list.current) {
      const links=Array.from(list.current.querySelectorAll('a'))
      if (links.length===0) return
      e.preventDefault()
      const index=links.indexOf(document.activeElement as HTMLAnchorElement)
      const next=e.key==='ArrowDown'?(index+1)%links.length:index-1
      if (next<0) input.current?.focus()
      else links[next]?.focus()
    }
  }}>
    <label><Search size={16}/><input type="search" ref={input} aria-label="搜索知识点、实验、科学史或速查资料" placeholder="搜索知识点与实验" value={query}
      aria-controls={active&&query.trim()?listId:undefined}
      onFocus={() => setActive(true)} onChange={e => { setQuery(e.target.value); setActive(true); setLimit(12) }}
      onKeyDown={e => { if (e.key === 'Enter' && !e.nativeEvent.isComposing && results[0]) { navigate(results[0].path); close(); input.current?.blur() } }}/></label>
    {active && query.trim() && <div className="search-results" ref={list} id={listId}><p role="status">{results.length ? '找到 '+results.length+resultUnit+(results.length>visible.length?'，显示最相关的 '+visible.length+' 项':'') : '未找到相关内容，请换个关键词。'}</p>
      {visible.map(row => <Link key={row.path} to={row.path} onClick={close}><b><FormulaText>{row.title}</FormulaText></b><small>{row.label}</small></Link>)}
      {visible.length<results.length&&<button className="search-more text-link" type="button" onClick={()=>setLimit(value=>value+12)}>显示更多结果</button>}
    </div>}
  </div>
}
