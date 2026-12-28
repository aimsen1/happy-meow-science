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
