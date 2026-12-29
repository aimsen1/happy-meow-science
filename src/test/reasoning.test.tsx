import { expect,it } from 'vitest'
import { MemoryRouter,Routes,Route } from 'react-router-dom'
import { render,screen,fireEvent } from '@testing-library/react'
import ReasoningPage from '../pages/ReasoningPage'
import { reasoning,reasoningPath,reasoningKey } from '../data/reasoning'
import { exportStudy,importStudy,readStudy } from '../lib/study'

it('跳步和错误断言有不同提示，数据合并兼容旧版',()=>{
  const item=reasoning[0]
  const old=exportStudy()
  render(<MemoryRouter initialEntries={[reasoningPath(item)]}><Routes>
    <Route path="/reasoning/:subject/:number" element={<ReasoningPage/>}/>
  </Routes></MemoryRouter>)
  fireEvent.click(screen.getByText('标出图中线索'))
  expect(screen.getByText(/各跨过几个单位格/)).toBeVisible()
  fireEvent.click(screen.getByText('隐藏线索'))
  fireEvent.click(screen.getByText(item.steps[2]))
  expect(screen.getByRole('status')).toHaveTextContent(item.hints[0])
  fireEvent.click(screen.getByText(item.distractor))
  expect(screen.getByRole('status')).toHaveTextContent(item.correction)
  expect(readStudy().reasoned).toBeUndefined()
  for(const step of item.steps)fireEvent.click(screen.getByText(step))
  expect(screen.getByText('推理完成')).toBeVisible()
  const backup=exportStudy()
  fireEvent.click(screen.getByText('打乱重做'))
  expect(screen.queryByText('推理完成')).toBeNull()
  localStorage.clear()
  importStudy(old)
  importStudy(backup)
  expect(importStudy(backup).reasoned).toEqual([reasoningKey(item)])
  expect(()=>importStudy(backup.replace(reasoningKey(item),'unknown'))).toThrow('推理进度')
  expect(readStudy().completed).toEqual([])
  localStorage.clear()
})
