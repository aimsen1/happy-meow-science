import { fireEvent, render, screen } from '@testing-library/react'
import { expect, it, vi } from 'vitest'
import { makeDeck, Recall } from '../components/Recall'
import { catalog } from '../lib/catalog'

it('每个课时至少三张自测卡，卡面与答案非空',()=>{
  const sizes = catalog.map(({section})=>{
    const cards = makeDeck(section)
    expect(cards.every(c=>c.prompt.trim() && c.answer.trim())).toBeTruthy()
    return cards.length
  })
  expect(Math.min(...sizes)).toBeGreaterThanOrEqual(3)
})

it('先作答再自评，只重练选中的卡，完整重开后可去练习',async()=>{
  const practice = vi.fn()
  const section = catalog[0].section
  const cards = makeDeck(section)
  render(<Recall section={section} onPractice={practice}/>)
  fireEvent.click(screen.getByText(/合上课本/))
  const box=await screen.findByRole('textbox')
  fireEvent.change(box,{target:{value:'我的解释'}})
  expect(screen.queryByText('能独立答出')).toBeNull()
  const click=(label:string)=>fireEvent.click(screen.getByText(label))
  for(let i=0;i<cards.length;i++){
    click('查看参考讲解')
    expect(screen.getByRole('textbox')).toHaveAttribute('readonly')
    click(i===0?'还要再练':'能独立答出')
    if(i<cards.length-1) expect(screen.getByRole('textbox')).toHaveValue('')
  }
  click('只重练这 1 张')
  expect(screen.getByText(cards[0].prompt)).toBeVisible()
  click('查看参考讲解')
  click('能独立答出')
  expect(screen.queryByText(/只重练/)).toBeNull()
  click('去做分层习题')
  expect(practice).toHaveBeenCalledOnce()
  click('重练本节全部')
  expect(screen.getByRole('progressbar')).toHaveAttribute('max',String(cards.length))
  expect(localStorage.length).toBe(0)
})

it('提问代替泄露结论的标题，讲解附上课内实例',async()=>{
  const {recallQuestions}=await import('../data/recallQuestions')
  const all=catalog.flatMap(({section})=>makeDeck(section))
  const prompts=new Set(all.map(c=>c.prompt))
  for(const [original,question] of Object.entries(recallQuestions)){
    expect(prompts.has(question),original).toBe(true)
    expect(prompts.has(original),original).toBe(false)
    expect(question).toMatch(/[？。]$/)
  }
  const expected=catalog.flatMap(({section})=>section.knowledge.filter(k=>k.core&&k.details?.[1]))
  const shown=new Set(all.map(c=>c.example))
  for(const k of expected) expect(shown.has(k.details?.[1])).toBe(true)
  expect(all.filter(c=>c.example).length).toBeGreaterThanOrEqual(507)
})
