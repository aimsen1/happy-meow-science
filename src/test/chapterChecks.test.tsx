import {it,expect} from 'vitest'
import {fireEvent,render,screen} from '@testing-library/react'
import {catalog} from '../lib/catalog'
import {chapterChecks} from '../data/chapterChecks'
import {EssentialsPanel} from '../components/EssentialsPanel'

it('每章恰有一道易错判断，课号存在且解释已编入检索',()=>{
  const rows=catalog.filter(r=>r.check)
  expect(rows).toHaveLength(Object.values(chapterChecks).flat().length)
  expect(new Set(rows.map(r=>r.chapter)).size).toBe(rows.length)
  expect(new Set(rows.map(r=>r.chapter))).toEqual(new Set(catalog.map(r=>r.chapter)))
  for(const row of rows){
    expect(row.content).toContain(row.check![3])
    expect(row.number).toBe(row.check![0])
  }
})

it('答题显示推理，切换背诵时隐藏题干并清除答案',()=>{
  const row=catalog.find(r=>r.check)!
  const [,claim,answer,reason]=row.check!
  render(<EssentialsPanel items={row.essentials!} check={row.check}/>)
  expect(screen.getByText(claim)).toBeVisible()
  expect(screen.getByRole('status')).toBeEmptyDOMElement()
  fireEvent.click(screen.getByText(answer?'错误':'正确'))
  expect(screen.getByRole('status')).toHaveTextContent(reason)
  fireEvent.click(screen.getByText('再答一次'))
  expect(screen.getByRole('status')).toBeEmptyDOMElement()
  fireEvent.click(screen.getByText(answer?'正确':'错误'))
  expect(screen.getByRole('status')).toHaveTextContent('答对了')
  fireEvent.click(screen.getByText('遮住内容背一遍'))
  expect(screen.queryByText(claim)).toBeNull()
  fireEvent.click(screen.getByText('显示全部'))
  expect(screen.getByRole('status')).toBeEmptyDOMElement()
})
