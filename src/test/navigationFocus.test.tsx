import {describe,expect,it} from 'vitest'
import {fireEvent,render,screen,within} from '@testing-library/react'
import {MemoryRouter} from 'react-router-dom'
import {App} from '../App'

describe('导航与搜索的焦点顺序',()=>{
  it('菜单打开后焦点进入导航，转入搜索或点到外部就关闭',()=>{
    render(<MemoryRouter><App/></MemoryRouter>)
    const menu=screen.getByRole('button',{name:'打开导航'})
    const nav=screen.getByRole('navigation',{name:'主导航'})
    fireEvent.click(menu)
    expect(within(nav).getAllByRole('link')[0]).toHaveFocus()
    fireEvent.focusIn(screen.getByRole('searchbox'))
    expect(menu).toHaveAttribute('aria-expanded','false')
    fireEvent.click(menu)
    fireEvent.pointerDown(document.body)
    expect(menu).toHaveAttribute('aria-expanded','false')
  })
  it('新增条目从第一条开始读，输入法组合时方向键留给输入法',()=>{
    render(<MemoryRouter><App/></MemoryRouter>)
    const search=screen.getByRole('searchbox')
    search.focus()
    fireEvent.change(search,{target:{value:'电'}})
    fireEvent.keyDown(search,{key:'ArrowDown',isComposing:true})
    expect(search).toHaveFocus()
    fireEvent.keyDown(search,{key:'ArrowUp'})
    const more=screen.getByRole('button',{name:'显示更多结果'})
    expect(more).toHaveFocus()
    fireEvent.click(more)
    expect(within(screen.getByRole('search')).getAllByRole('link')[12]).toHaveFocus()
    fireEvent.keyDown(document.activeElement!,{key:'Escape'})
    expect(search).toHaveFocus()
    expect(search).toHaveValue('')
  })
})
