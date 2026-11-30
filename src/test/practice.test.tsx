import { fireEvent, render, screen, within, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { App } from '../App'
import { catalog } from '../lib/catalog'
import { exportStudy, importStudy, readStudy, updateStudy } from '../lib/study'

const row = catalog.find(row => row.section.exercises.some(q => q.id === 'math-absolute-1'))!
const practice = row.path + '&tab=practice'
function mount(path: string) {
  return render(<MemoryRouter initialEntries={[path]} future={{ v7_startTransition:true, v7_relativeSplatPath:true }}><App/></MemoryRouter>)
}
const cards = () => Array.from(document.querySelectorAll<HTMLElement>('.exercise-card'))
const click = (name: string | RegExp) => fireEvent.click(screen.getByRole('button', { name }))
const tab = (name: string) => fireEvent.click(screen.getByRole('tab', { name }))

describe('章节学习与分层习题', () => {
  it('切换五个模块，展示对应知识、考点和错因', async () => {
    mount(row.path)
    expect(screen.getAllByRole('tab')).toHaveLength(5)
    expect(screen.getAllByText('喵博士小贴士')[0]).toBeVisible()
    tab('高频考点')
    expect(screen.getByText('由绝对值求原数')).toBeVisible()
    tab('易错题型')
    expect(screen.getAllByText('常见错因')[0]).toBeVisible()
    tab('本节动画')
    expect(await screen.findByRole('heading',{name:'有理数数轴实验'})).toBeVisible()
    fireEvent.keyDown(screen.getByRole('tab', {name:'本节动画'}), {key:'ArrowLeft'})
    expect(screen.getByRole('tab',{name:'分层习题'})).toHaveAttribute('aria-selected','true')
  })
  it('难度与重点取交集，清除空筛选可恢复', () => {
    mount(practice)
    expect(cards()).toHaveLength(7)
    fireEvent.change(screen.getByLabelText('难度'), {target:{value:'easy'}})
    expect(cards()).toHaveLength(2)
    fireEvent.click(screen.getByLabelText('只看重点习题'))
    expect(cards()).toHaveLength(0)
    click('清除筛选')
    fireEvent.change(screen.getByLabelText('难度'), {target:{value:'hard'}})
    fireEvent.click(screen.getByLabelText('只看重点习题'))
    expect(cards()).toHaveLength(3)
    expect(within(cards()[0]).getByText('解答题')).toBeVisible()
  })
  it('每道题独立作答和展开，再次收起保留输入', () => {
    mount(practice)
    const [choice, fill] = cards().map(card => within(card))
    expect(screen.queryByText('参考答案')).toBeNull()
    fireEvent.click(choice.getAllByRole('radio')[2])
    fireEvent.change(fill.getByLabelText('我的答案'), {target:{value:'7'}})
    fireEvent.click(choice.getByRole('button',{name:'查看答案与解析'}))
    expect(choice.getByText('分步解析')).toBeVisible()
    expect(fill.queryByText('参考答案')).toBeNull()
    fireEvent.click(fill.getByRole('button',{name:'查看答案与解析'}))
    fireEvent.click(choice.getByRole('button',{name:'收起答案与解析'}))
    expect(fill.getByText('考查知识点')).toBeVisible()
    expect(choice.getAllByRole('radio')[2]).toBeChecked()
    expect(fill.getByLabelText('我的答案')).toHaveValue('7')
  })
})

describe('错题重刷与学习记录', () => {
  it('从章节加入错题和收藏，重新挂载后二刷并移出已掌握题', () => {
    const view = mount(practice)
    const card = within(cards()[0])
    fireEvent.click(card.getByRole('button',{name:'加入错题本'}))
    fireEvent.click(card.getByRole('button',{name:'收藏题目'}))
    fireEvent.click(card.getByRole('button',{name:'查看答案与解析'}))
    view.unmount()
    mount('/mistakes')
    expect(cards()).toHaveLength(1)
    expect(screen.queryByText('参考答案')).toBeNull()
    click('标记已掌握')
    click('移出当前已掌握错题（1）')
    expect(cards()).toHaveLength(0)
    click('收藏夹（1）')
    expect(cards()).toHaveLength(1)
    click('取消收藏')
    click('已掌握（1）')
    click('已掌握 · 撤销')
    expect(readStudy()).toMatchObject({mistakeIds:[],favoriteIds:[],masteredIds:[]})
  })
  it('按学科、年级、难度组合筛选，仅清理当前结果', () => {
    const ids = ['math-absolute-1','physics-ohm-2','chemistry-conservation-3']
    updateStudy({mistakeIds:ids, masteredIds:ids})
    mount('/mistakes')
    fireEvent.change(screen.getByLabelText('年级'), {target:{value:'9'}})
    expect(cards()).toHaveLength(2)
    fireEvent.change(screen.getByLabelText('学科'), {target:{value:'physics'}})
    fireEvent.change(screen.getByLabelText('难度'), {target:{value:'hard'}})
    expect(cards()).toHaveLength(0)
    fireEvent.change(screen.getByLabelText('难度'), {target:{value:'medium'}})
    click('移出当前已掌握错题（1）')
    expect(readStudy().mistakeIds).toEqual([ids[0], ids[2]])
    click('清除筛选')
    expect(cards()).toHaveLength(2)
  })
  it('手动加入和移出错题可持久化，重新加入清除已掌握标记', () => {
    mount(practice)
    const card = within(cards()[0])
    for (const name of ['加入错题本','移出错题本','标记已掌握','加入错题本','移出错题本']) {
      fireEvent.click(card.getByRole('button',{name}))
    }
    expect(readStudy().mistakeIds).toEqual([])
    expect(readStudy().masteredIds).toEqual([])
  })
  it('保留 M2 小节进度，备份合并可重复且不会抹去现有记录', () => {
    localStorage.setItem('happy-meow.study.v1',JSON.stringify({recent:row.path,completed:[row.path],mistakeIds:[]}))
    expect(readStudy().completed).toEqual([row.path])
    updateStudy({favoriteIds:['math-absolute-1'],masteredIds:['physics-ohm-2']})
    const backup = exportStudy()
    localStorage.clear()
    updateStudy({mistakeIds:['chemistry-conservation-3']})
    importStudy(backup); importStudy(backup)
    expect(readStudy()).toEqual({recent:row.path,completed:[row.path],favoriteIds:['math-absolute-1'],masteredIds:['physics-ohm-2'],mistakeIds:['chemistry-conservation-3']})
    const bad = JSON.parse(backup)
    bad.study.completed.push('/missing')
    const before = exportStudy()
    expect(() => importStudy(JSON.stringify(bad))).toThrow()
    expect(() => importStudy('{"version":99}')).toThrow()
    expect(exportStudy()).toBe(before)
  })
  it('从页面导入合法备份并拒绝损坏的 JSON', async () => {
    const payload = JSON.parse(exportStudy())
    payload.study.mistakeIds = ['math-absolute-1']
    mount('/mistakes')
    const input = screen.getByLabelText('学习记录备份文件')
    fireEvent.change(input, {target:{files:[{text:async()=>JSON.stringify(payload)}]}})
    await waitFor(() => expect(cards()).toHaveLength(1))
    fireEvent.change(input, {target:{files:[{text:async()=>'{'}]}})
    expect(await screen.findByText(/导入失败/)).toBeVisible()
    expect(cards()).toHaveLength(1)
  })
})
