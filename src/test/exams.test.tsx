import { fireEvent, render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { beforeAll, describe, expect, it } from 'vitest'
import { App } from '../App'
import { examPapers } from '../data/exams/papers'
import { examProvinces, examYears } from '../types/exams'

function open(path:string) {
  return render(<MemoryRouter initialEntries={[path]} future={{v7_startTransition:true,v7_relativeSplatPath:true}}><App/></MemoryRouter>)
}

beforeAll(()=>{
  HTMLDialogElement.prototype.showModal??=function(){this.setAttribute('open','')}
  HTMLDialogElement.prototype.close??=function(){this.removeAttribute('open')}
})

describe('中考真题与界面回归',()=>{
  it('仅登记三年内经审核的试卷，PDF 及答案页符合数据契约',()=>{
    expect(Object.keys(examProvinces)).toHaveLength(31)
    expect([...new Set(examPapers.map(paper=>paper.year))]).toEqual([...examYears])
    expect(new Set(examPapers.map(paper=>paper.id)).size).toBe(examPapers.length)
    for (const paper of examPapers) {
      expect(paper.province in examProvinces).toBe(true)
      expect(paper.source.url).toMatch(/^https:\/\//)
      for (const part of paper.parts) {
        expect(['math','physics','chemistry']).toContain(part.subject)
        expect(part.page).toBeGreaterThanOrEqual(1)
        expect(part.page).toBeLessThanOrEqual(paper.pdf.pages)
        if(part.answerPage) {
          expect(part.answerPage).toBeGreaterThan(part.page)
          expect(part.answerPage).toBeLessThanOrEqual(paper.pdf.pages)
        }
      }
      for (const document of [paper.pdf,paper.answers]) if(document) {
        expect(document.remote).toMatch(/^https:\/\/.+\.pdf(?:\?.+)?$/i)
        expect(document.pages).toBeGreaterThan(1)
        expect(document.bytes).toBeGreaterThan(1000)
      }
    }
  })

  it('学科筛选会显示合订本，并将阅读链接定位到该科目与参考答案',async()=>{
    open('/exams?province=fujian&year=2026&subject=physics')
    expect(screen.getByRole('heading',{name:'中考真题',level:1})).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button',{name:/在线查看 2026 年福建/}))
    const dialog=await screen.findByRole('dialog')
    const link=within(dialog).getByRole('link',{name:'在新标签页打开 PDF'})
    expect(link.getAttribute('href')).toMatch(/\.pdf#page=38$/)
    fireEvent.click(within(dialog).getByRole('button',{name:'物理答案'}))
    expect(link.getAttribute('href')).toMatch(/\.pdf#page=47$/)
    fireEvent.click(within(dialog).getByRole('button',{name:'关闭弹窗'}))
    expect(screen.getByLabelText('省级地区')).toHaveValue('fujian')
  })

  it('原站允许嵌入的单科卷可在站内查看并切换参考答案',async()=>{
    open('/exams?paper=jiangxi-2025-chemistry')
    const dialog=await screen.findByRole('dialog')
    expect(within(dialog).getByTitle(/江西中考化学试卷 PDF 预览/)).toHaveAttribute('src',expect.stringContaining('341233507204.pdf'))
    expect(within(dialog).getByRole('button',{name:'下载 PDF'})).toBeInTheDocument()
    fireEvent.click(within(dialog).getByRole('button',{name:'参考答案'}))
    expect(within(dialog).getByTitle(/参考答案 PDF 预览/)).toHaveAttribute('src',expect.stringContaining('341233765859.pdf'))
  })

  it('无收录地区显示实际空状态，仍能回到完整目录',async()=>{
    open('/exams?province=xizang')
    expect(screen.getByText('当前筛选暂无已核验的 PDF')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button',{name:'清除筛选'}))
    expect(await screen.findByText(examPapers.length+' 份符合条件')).toBeInTheDocument()
  })

  it('合法章节中失效的小节参数恢复到首节',()=>{
    open('/subject/math/book/math-7a/chapter/ch-1?section=old')
    expect(screen.getByRole('heading',{name:'有理数',level:1})).toBeInTheDocument()
    expect(screen.getByRole('heading',{name:'正数和负数',level:2})).toBeInTheDocument()
  })
})
