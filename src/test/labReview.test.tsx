import {describe,it,expect} from 'vitest'
import {render,fireEvent,screen} from '@testing-library/react'
import {MemoryRouter} from 'react-router-dom'
import {LabReview} from '../components/LabReview'
import {lessonsForLab,focusLessons} from '../lib/labLessons'
import {catalog} from '../lib/catalog'
import {experimentIds} from '../components/ExperimentPreviews'
import {AnimationLab} from '../pages/AnimationLab'

describe('实验中的教材复习',()=>{
  it('主课符合实验主题，其他关联课时完整',()=>{
    for(const id of experimentIds){
      const rows=lessonsForLab(id)
      expect(rows.length).toBeGreaterThan(0)
      if(focusLessons[id]) expect(rows[0].section.title).toBe(focusLessons[id])
      expect(rows.map(r=>r.path).sort()).toEqual(catalog.filter(r=>r.section.animationIds.includes(id)).map(r=>r.path).sort())
      for(const {section} of rows) expect(section.lessonMap?.takeaway).toBeTruthy()
    }
  })
  it('从直线和圆切换到勾股定理，同步更新练习链接',async()=>{
    const lessons=lessonsForLab('circle-line')
    render(<MemoryRouter><LabReview lessons={lessons}/></MemoryRouter>)
    fireEvent.click(screen.getByText(/复习关联知识 · 点和圆/))
    fireEvent.change(await screen.findByRole('combobox'),{target:{value:lessons[1].path}})
    expect(screen.getByText(/复习关联知识 · 勾股定理/)).toBeTruthy()
    expect(screen.getByText('阅读完整知识点').getAttribute('href')).toBe(lessons[1].path)
    expect(screen.getByText('做本课习题').getAttribute('href')).toBe(lessons[1].path+'&tab=practice')
  })
  it('课时名可检索出对应实验',()=>{
    render(<MemoryRouter initialEntries={['/animations?q=点和圆']}><AnimationLab/></MemoryRouter>)
    expect(screen.getByRole('link',{name:/直线与圆的三种位置/})).toBeTruthy()
  })
})
