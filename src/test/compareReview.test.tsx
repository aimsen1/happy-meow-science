import { it,expect } from 'vitest'
import { fireEvent,render,screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import CompareReview,{reviewChapters} from '../pages/CompareReview'
import { searchSite } from '../lib/siteSearch'

it('63 章的辨析卡覆盖全部课时，入口可检索',()=>{
  expect(reviewChapters).toHaveLength(63)
  expect(new Set(reviewChapters.flatMap(r=>r.deck.map(c=>c.source?.path))).size).toBe(216)
  for(const c of reviewChapters) expect(c.deck.length).toBeGreaterThan(0)
  expect(searchSite('易混概念复习').filter(r=>r.path.startsWith('/compare?'))).toHaveLength(3)
})

it('独立练习不引用卡片外的前例，保留定量判断条件',()=>{
  const cards=reviewChapters.flatMap(c=>c.deck)
  for(const c of cards) expect(c.prompt).not.toMatch(/前例|上述动滑轮|这个全等式|按这套规则/)
  for(const [topic,values] of [
    ['向 50 g 水加入 20 g',['30 g']],
    ['向 50 g 水加入 30 g',['36 g']],
    ['空心铝球质量',['54 克','30 立方厘米','2.7 克']],
    ['甲方案每月',['20 元','1 元','3 元']],
  ] as const){
    const question=cards.find(c=>c.prompt.includes(topic))?.prompt
    for(const value of values) expect(question).toContain(value)
  }
})

it('切换章节和科目时重置草稿并更新参考课时',()=>{
  render(<MemoryRouter initialEntries={['/compare?subject=physics&chapter=1']}><CompareReview/></MemoryRouter>)
  const input=screen.getByRole('textbox')
  fireEvent.change(input,{target:{value:'草稿'}})
  fireEvent.click(screen.getByText('查看参考讲解'))
  expect(screen.getByText(/回看课时/)).toHaveAttribute('href',expect.stringContaining('/subject/physics/'))
  fireEvent.change(screen.getByRole('combobox'),{target:{value:'2'}})
  expect(screen.getByRole('textbox')).toHaveValue('')
  expect(screen.queryByText(/回看课时/)).toBeNull()
  fireEvent.click(screen.getByText('化学'))
  expect(screen.getByRole('combobox')).toHaveValue('1')
})

it('连读本章后直达同章自测，切换章节更新课时',()=>{
  render(<MemoryRouter initialEntries={['/compare?mode=read&subject=physics&chapter=1']}><CompareReview/></MemoryRouter>)
  expect(screen.getAllByText('遮住内容背一遍')).toHaveLength(4)
  expect(screen.getByText('1.4 测量平均速度')).toHaveAttribute('href',expect.stringContaining('section=s-4'))
  fireEvent.change(screen.getByRole('combobox'),{target:{value:'2'}})
  expect(screen.getByText('2.1 声音的产生与传播')).toBeVisible()
  fireEvent.click(screen.getByText('本章易混概念自测'))
  expect(screen.getByRole('combobox')).toHaveValue('2')
  expect(screen.getByText('查看参考讲解')).toBeVisible()
})

it('练习单关联各课例题和本章判断，换章后收起解答',()=>{
  render(<MemoryRouter initialEntries={['/compare?mode=read&subject=physics&chapter=1']}><CompareReview/></MemoryRouter>)
  fireEvent.click(screen.getByText('本章例题练习单'))
  expect(screen.getAllByText('核对例题解答')).toHaveLength(4)
  expect(screen.getByText('核对判断依据')).toBeVisible()
  const detail=screen.getAllByText('核对例题解答')[0].closest('details')!
  detail.open=true
  fireEvent.change(screen.getByRole('combobox'),{target:{value:'2'}})
  expect(screen.getAllByText('核对例题解答')[0].closest('details')).not.toHaveAttribute('open')
  fireEvent.click(screen.getByText('回看本章必记'))
  expect(screen.getByRole('combobox')).toHaveValue('2')
  expect(screen.getByText('2.1 声音的产生与传播')).toBeVisible()
})
