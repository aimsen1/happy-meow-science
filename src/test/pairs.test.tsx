import { expect, it } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { historyPairs } from '../data/history/pairs'
import { scienceHistories } from '../data/history'
import { HistoryPairs } from '../components/HistoryPair'

it('每则故事都有跨学科对照，两端 ID 有效且主题唯一',()=>{
  const stories = new Map(Object.entries(scienceHistories).flatMap(([subject,collection])=>
    collection.events.map(event=>[event.id,subject] as const)))
  const covered = new Set<string>()
  for (const pair of historyPairs) {
    const a = pair.left[0], b = pair.right[0]
    expect(stories.get(a)).not.toEqual(stories.get(b))
    covered.add(a)
    covered.add(b)
  }
  expect(covered).toEqual(new Set(stories.keys()))
  expect(new Set(historyPairs.map(p=>p.theme)).size).toBe(historyPairs.length)
})

it('可查看两项来源、重新判断和跳转另一科，切换故事后重置',async()=>{
  const view=(id:string)=><MemoryRouter><HistoryPairs story={id}/></MemoryRouter>
  const {rerender}=render(view('zhao'))
  fireEvent.click(screen.getByText(/把边界画在哪里/))
  const yes=await screen.findByRole('button',{name:'支持'})
  expect(screen.getAllByRole('link',{name:/查看来源/})).toHaveLength(2)
  expect(screen.getByText('读另一篇故事')).toHaveAttribute('href','/subject/chemistry/explore/history?event=lavoisier')
  fireEvent.click(screen.getByText('证据不足'))
  expect(screen.getByRole('status')).toHaveTextContent('再比较一下')
  fireEvent.click(screen.getByText('收起解析，重新判断'))
  expect(screen.queryByRole('status')).toBeNull()
  fireEvent.click(yes)
  expect(screen.getByRole('status')).toHaveTextContent('判断正确')
  rerender(view('lavoisier'))
  expect(screen.queryByRole('status')).toBeNull()
})
