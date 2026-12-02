import { fireEvent, render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { beforeAll, describe, expect, it } from 'vitest'
import { App } from '../App'
import { filterStep, freshFilter, indicatorResult, metalResult, solutionResult } from '../data/chemistry/labModel'

function open(path:string) {
  return render(<MemoryRouter initialEntries={['/subject/chemistry'+path]} future={{v7_startTransition:true,v7_relativeSplatPath:true}}><App/></MemoryRouter>)
}
const click = (name:string) => fireEvent.click(screen.getByRole('button',{name}))

beforeAll(()=>{
  HTMLDialogElement.prototype.showModal ??= function () { this.setAttribute('open','') }
  HTMLDialogElement.prototype.close ??= function () { this.removeAttribute('open') }
})

describe('化学资源交互',()=>{
  it('可按类型和关键词联合查找方程式，并回到对应课时',async()=>{
    open('/equations')
    fireEvent.change(screen.getByLabelText('基本反应类型'),{target:{value:'displacement'}})
    expect(await screen.findByText('共 15 条')).toBeInTheDocument()
    fireEvent.change(screen.getByRole('searchbox',{name:'关键词'}),{target:{value:'FeSO4'}})
    const heading=await screen.findByRole('heading',{name:'铁与硫酸铜'})
    const card=within(heading.closest('article')!)
    expect(card.getByText('=',{exact:true})).toBeInTheDocument()
    expect(card.getByText('实验现象')).toBeInTheDocument()
    expect(card.getByText(/波尔多液配制/)).toBeInTheDocument()
    expect(card.getByRole('link',{name:'回到对应课时'})).toHaveAttribute('href','/subject/chemistry/book/chemistry-9b/chapter/ch-8?section=s-2')
  })

  it('可点开物质实拍，图片详情关闭后保留筛选',async()=>{
    open('/substances?q='+encodeURIComponent('聚乙烯'))
    click('查看聚乙烯图片')
    const dialog=await screen.findByRole('dialog',{name:'聚乙烯的图片'})
    expect(within(dialog).getByRole('img',{name:/聚乙烯颗粒/})).toBeInTheDocument()
    expect(within(dialog).getByRole('img',{name:'C 2 个，H 4 个'})).toBeInTheDocument()
    click('关闭弹窗')
    expect(screen.getByRole('searchbox',{name:'关键词'})).toHaveValue('聚乙烯')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('按生活场景筛选，放大实拍图，再做观察题',async()=>{
    open('/explore/life')
    click('居家')
    expect(screen.queryByRole('heading',{name:/米饭/})).not.toBeInTheDocument()
    fireEvent.click(screen.getByRole('button',{name:/放大照片：塑料瓶上的 PET/}))
    expect(within(await screen.findByRole('dialog',{name:'实物照片'})).getByRole('img',{name:/PET 1/})).toBeInTheDocument()
    click('关闭弹窗')
    click('这处标记指明塑料的树脂类别')
    expect(screen.getByRole('status')).toHaveTextContent(/答对了。PET 1 是材质标志/)
  })

  it('元素详情可按原子序数跳转，打开图片和相邻元素',async()=>{
    open('/periodic?element=26')
    const dialog=screen.getByRole('dialog',{name:'铁 Fe · 26'})
    expect(within(dialog).getByRole('img',{name:/铁样品/})).toBeInTheDocument()
    expect(within(dialog).getByRole('img',{name:/Fe 的原子分层示意图/})).toBeInTheDocument()
    click('下一个元素')
    expect(await screen.findByRole('dialog',{name:'钴 Co · 27'})).toBeInTheDocument()
    click('关闭弹窗')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('记录显色和析晶结果，重置条件后仍可比较',async()=>{
    open('/lab')
    expect(screen.getByRole('button',{name:'记入实验记录'})).toBeDisabled()
    click('滴加指示剂')
    click('记入实验记录')
    click('溶解与结晶')
    expect(await screen.findByRole('button',{name:'搅拌至平衡'})).toBeInTheDocument()
    click('搅拌至平衡')
    fireEvent.change(screen.getByLabelText('温度'),{target:{value:'20'}})
    expect(screen.getByText('40 g')).toBeInTheDocument()
    click('记入实验记录')
    click('重置实验台')
    expect(screen.getByRole('button',{name:'搅拌至平衡'})).toBeEnabled()
    expect(within(screen.getByRole('table')).getByText('指示剂比色')).toBeInTheDocument()
    expect(within(screen.getByRole('table')).getByText(/固体 40 g/)).toBeInTheDocument()
  })
})

describe('虚拟实验的定量模型',()=>{
  it('酸与碱稀释时接近中性，水保持中性',()=>{
    expect(indicatorResult('vinegar',80).pH).toBeGreaterThan(3)
    expect(indicatorResult('bicarbonate',80).pH).toBeLessThan(8)
    expect(indicatorResult('water',80).pH).toBe(7)
  })

  it('降温析出蔗糖，已溶量和未溶量的总和保持不变',()=>{
    expect(solutionResult('sugar',50,140,60)).toMatchObject({dissolved:140,solid:0,saturated:false})
    expect(solutionResult('sugar',50,140,20)).toMatchObject({dissolved:100,solid:40,saturated:true})
  })

  it('过滤需要漏斗和滤纸，蒸发只改变水量，溶解与析出的盐仍可核算',()=>{
    const fresh=freshFilter()
    expect(filterStep(fresh,{type:'pour'}).bench).toBe(fresh)
    expect(filterStep(fresh,{type:'evaporate',amount:20}).bench).toBe(fresh)
    const filtered=(['funnel','paper','pour'] as const).reduce((bench,type)=>filterStep(bench,{type}).bench,fresh)
    const after=filterStep(filtered,{type:'evaporate',amount:60}).bench
    expect(after.filtered).toBe(true)
    expect(after.sand).toBe(8)
    expect(after.salt).toBe(12)
    expect(solutionResult('salt',after.water-after.evaporated,after.salt,20)).toMatchObject({dissolved:7.2,solid:4.8})
    expect(filterStep(after,{type:'evaporate',amount:99}).bench.evaporated).toBe(80)
  })

  it('置换受限于粒子数，铜片和水作为对照时无置换',()=>{
    expect(metalResult('iron','copper-sulfate',6,8,20)).toMatchObject({converted:6,pieces:0,ions:2})
    expect(metalResult('zinc','copper-sulfate',6,2,20)).toMatchObject({converted:2,pieces:4,ions:0})
    expect(metalResult('copper','copper-sulfate',6,8,20)).toMatchObject({reaction:false,converted:0,ions:8})
    expect(metalResult('iron','water',6,8,20)).toMatchObject({reaction:false,converted:0,ions:0})
  })
})
