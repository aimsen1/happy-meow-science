import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { BookMarked, FileText, FlaskConical, Home, Menu, Moon, Sun, X } from 'lucide-react'
import { subjects } from '../data/subjects'
import { useTheme } from '../hooks/useTheme'
import { CatalogSearch } from './CatalogSearch'

export function Layout() {
  const [open, setOpen] = useState(false)
  const { theme, toggle } = useTheme()
  const { pathname, search } = useLocation()
  const section = new URLSearchParams(search).get('section')
  const navigation = useRef<HTMLElement>(null)
  const menuButton = useRef<HTMLButtonElement>(null)
  useEffect(() => { setOpen(false) }, [pathname])
  useLayoutEffect(() => {
    if (document.scrollingElement) document.scrollingElement.scrollTop=0
  }, [pathname, section])
  useEffect(() => {
    if (!open) return
    navigation.current?.querySelector('a')?.focus({preventScroll:true})
    function dismissOutside(event:Event){
      const target=event.target
      if(target instanceof Node && !navigation.current?.contains(target) && !menuButton.current?.contains(target)){
        setOpen(false)
      }
    }
    function onKey(event: KeyboardEvent) {
      if(event.isComposing) return
      if (event.key === 'Escape') { setOpen(false); menuButton.current?.focus() }
    }
    window.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown',dismissOutside)
    document.addEventListener('focusin',dismissOutside)
    return ()=>{
      window.removeEventListener('keydown',onKey)
      document.removeEventListener('pointerdown',dismissOutside)
      document.removeEventListener('focusin',dismissOutside)
    }
  }, [open])
  return <div className="app"><a className="skip" href="#content" onClick={e => { e.preventDefault(); document.getElementById('content')?.focus() }}>跳到主要内容</a>
    <header><div className="topbar">
      <Link to="/" className="brand" aria-label="初中数理化学习-快乐喵 首页"><img src={import.meta.env.BASE_URL + 'cat.svg'} alt="" width="42" height="42"/><span><b>快乐喵</b><small>初中数理化学习</small></span></Link>
      <nav ref={navigation} id="main-nav" aria-label="主导航" className={open ? 'nav open' : 'nav'} onClick={() => setOpen(false)}>
        <NavLink end to="/"><Home/>学习首页</NavLink>
        {subjects.map(subject => <NavLink key={subject.id} to={'/subject/' + subject.id}>{subject.name}</NavLink>)}
        <NavLink to="/animations"><FlaskConical/>动画实验室</NavLink>
        <NavLink to="/exams"><FileText/>中考真题</NavLink>
        <NavLink to="/mistakes"><BookMarked/>错题本</NavLink>
      </nav>
      <div className="header-tools"><CatalogSearch/><button className="icon-button" onClick={toggle} aria-label={theme === 'dark' ? '切换浅色模式' : '切换深色模式'}>{theme === 'dark' ? <Sun/> : <Moon/>}</button>
      <button ref={menuButton} aria-controls="main-nav" aria-expanded={open} aria-label={open ? '关闭导航' : '打开导航'} className="icon-button menu-button" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button></div>
    </div></header>
    <main id="content" tabIndex={-1}><Outlet/></main>
    <footer><Link className="footer-brand" to="/">快乐喵 · 初中数理化学习</Link>
      <nav aria-label="页脚导航"><Link to="/animations">动画实验室</Link><Link to="/exams">中考真题</Link><Link to="/mistakes">错题本</Link></nav>
    </footer>
  </div>
}
