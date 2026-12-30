import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { expect, it } from 'vitest'
import { ChemistryReasoning } from '../components/ChemistryReasoning'
import { chemistryCases } from '../data/chemistry/reasoning'
import { exportStudy, importStudy, readStudy } from '../lib/study'
import ChemReview from '../pages/ChemReview'

it('化学判断错后可跨备份回练，改对后须主动移出', () => {
  localStorage.clear()
  const old = exportStudy()
  const lesson = render(<MemoryRouter>
    <ChemistryReasoning number="1.1" activity={chemistryCases['1/1']}/>
  </MemoryRouter>)
  const choose = (name: RegExp) => fireEvent.click(screen.getByRole('button', { name }))
  choose(/水蒸气/)
  const saved = exportStudy()
  lesson.unmount()
  localStorage.clear()
  importStudy(old)
  importStudy(saved)
  importStudy(saved)
  importStudy(old)
  expect(() => importStudy(saved.replace('"1.1"', '"99.9"'))).toThrow()
  expect(readStudy().chemReview).toEqual(['1.1'])
  render(<MemoryRouter><ChemReview/></MemoryRouter>)
  choose(/悬浮的小水滴/)
  expect(readStudy().chemReview).toEqual(['1.1'])
  choose(/已弄懂/)
  expect(readStudy().chemReview).toEqual([])
  expect(screen.getByText(/暂时没有待回练题/)).toBeTruthy()
})
