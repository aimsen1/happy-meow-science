import { useId, useMemo, useRef, useState } from 'react'
import { Search } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { searchCatalog } from '../lib/catalog'

export function CatalogSearch() {
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(false)
  const [limit, setLimit] = useState(12)
  const input = useRef<HTMLInputElement>(null)
  const list = useRef<HTMLDivElement>(null)
  const listId = useId()
  const navigate = useNavigate()
  const results = useMemo(()=>searchCatalog(query),[query])
  const visible = results.slice(0,limit)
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
    <label><Search size={16}/><input type="search" ref={input} aria-label="搜索章节、知识点或易错点" placeholder="搜索知识点" value={query}
      aria-controls={active&&query.trim()?listId:undefined}
      onFocus={() => setActive(true)} onChange={e => { setQuery(e.target.value); setActive(true); setLimit(12) }}
      onKeyDown={e => { if (e.key === 'Enter' && !e.nativeEvent.isComposing && results[0]) { navigate(results[0].path); close(); input.current?.blur() } }}/></label>
    {active && query.trim() && <div className="search-results" ref={list} id={listId}><p role="status">{results.length ? '找到 '+results.length+' 个小节'+(results.length>visible.length?'，显示最相关的 '+visible.length+' 项':'') : '未找到相关小节，请换个关键词。'}</p>
      {visible.map(row => <Link key={row.path} to={row.path} onClick={close}><b>{row.section.title}</b><small>{row.label}</small></Link>)}
      {visible.length<results.length&&<button className="search-more text-link" type="button" onClick={()=>setLimit(value=>value+12)}>显示更多小节</button>}
    </div>}
  </div>
}
