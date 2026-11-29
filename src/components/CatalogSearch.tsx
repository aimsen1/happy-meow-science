import { useRef, useState } from 'react'
import { Search } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { searchCatalog } from '../lib/catalog'

export function CatalogSearch() {
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(false)
  const input = useRef<HTMLInputElement>(null)
  const navigate = useNavigate()
  const results = searchCatalog(query)
  function close() { setQuery(''); setActive(false) }
  return <div className="catalog-search" role="search" onBlur={e => {
    if (!e.currentTarget.contains(e.relatedTarget)) setActive(false)
  }} onKeyDown={e => {
    if (e.key === 'Escape') { input.current?.focus(); close() }
  }}>
    <label><Search size={16}/><input type="search" ref={input} aria-label="搜索章节、知识点或易错点" placeholder="搜索知识点" value={query}
      onFocus={() => setActive(true)} onChange={e => { setQuery(e.target.value); setActive(true) }}
      onKeyDown={e => { if (e.key === 'Enter' && !e.nativeEvent.isComposing && results[0]) { navigate(results[0].path); close(); input.current?.blur() } }}/></label>
    {active && query.trim() && <div className="search-results"><p role="status">{results.length ? '找到 ' + results.length + ' 个小节' : '未找到相关小节，请换个关键词。'}</p>
      {results.map(row => <Link key={row.path} to={row.path} onClick={close}><b>{row.section.title}</b><small>{row.label}</small></Link>)}</div>}
  </div>
}
