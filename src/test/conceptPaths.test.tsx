import { it,expect } from 'vitest'
import { render,fireEvent,screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import ConceptPaths from '../pages/ConceptPaths'
import { conceptPaths } from '../lib/conceptPaths'
import { activities } from '../data/pathActivities'
import { updateStudy } from '../lib/study'

it('路径读取已学完课时，判断题不改写进度',()=>{
  const path=conceptPaths[0]
  updateStudy({completed:[path.paths[0]]})
  const before=localStorage.getItem('happy-meow.study.v1')
  render(<MemoryRouter initialEntries={['/paths?topic='+path.id]}><ConceptPaths/></MemoryRouter>)
  expect(screen.getByRole('progressbar')).toHaveAttribute('value','1')
  fireEvent.click(screen.getByText('不成立'))
  expect(screen.getByRole('status')).toHaveTextContent(activities[path.id].why)
  expect(localStorage.getItem('happy-meow.study.v1')).toBe(before)
})
