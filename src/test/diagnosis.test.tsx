import { expect, it } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { DiagnosisPanel } from '../components/Diagnosis'
import { diagnosisLessons } from '../lib/diagnosis'
import { books } from '../data/books'
import { searchSite } from '../lib/siteSearch'
import { FormulaText } from '../components/FormulaText'

it('每章一题，链接指向对应小节，全部公式可渲染',()=>{
  expect(diagnosisLessons.map(item=>item.chapter)).toEqual(books.flatMap(book=>book.chapters))
  expect(new Set(diagnosisLessons.map(item=>item.path)).size).toEqual(63)
  expect(searchSite('错因诊断').map(hit=>hit.path).sort()).toEqual(diagnosisLessons.map(item=>item.path).sort())
  const all = diagnosisLessons.flatMap(({task})=>[task.prompt,...task.steps,task.correction,task.check,task.answer])
  const {container}=render(<>{all.map((line,i)=><FormulaText key={i}>{line}</FormulaText>)}</>)
  expect(container.querySelector('.katex-error')).toBeNull()
  expect(container.querySelectorAll('.katex')).toHaveLength((all.join('').match(/\$/g) ?? []).length/2)
  expect(container.querySelector('annotation')?.textContent).toBeTruthy()
})

it('定位首次错误，提示向前或向后检查，变式与重做互相独立',()=>{
  const item=diagnosisLessons.find(({task})=>task.error===2)!
  render(<MemoryRouter><DiagnosisPanel chapter={item.chapter}/></MemoryRouter>)
  fireEvent.click(screen.getByText('第 3 步'))
  expect(screen.getByText(/前面已经出了错/)).toBeVisible()
  fireEvent.click(screen.getByText('第 1 步'))
  expect(screen.getByText(/仍然成立/)).toBeVisible()
  fireEvent.click(screen.getByText('第 2 步'))
  expect(screen.getByText(/找对了/)).toBeVisible()
  fireEvent.click(screen.getByText('看变式解析'))
  expect(screen.getByText('收起变式解析')).toHaveAttribute('aria-expanded','true')
  fireEvent.click(screen.getByText('重新判断'))
  expect(screen.queryByText(/找对了/)).toBeNull()
  fireEvent.click(screen.getByText('直接看纠错过程'))
  expect(screen.getByText('看变式解析')).toHaveAttribute('aria-expanded','false')
  expect(screen.getByText('回看相关知识点')).toHaveAttribute('href',item.path.split('&')[0])
})
