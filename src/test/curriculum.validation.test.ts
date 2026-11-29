import { describe, expect, it } from 'vitest'
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { books } from '../data/books'
import { validateCurriculum } from '../lib/validateCurriculum'
import type { Difficulty, Exercise } from '../types/curriculum'

describe('教材数据校验', () => {
  it('每册教材使用独立的官方阅读页与备用详情页', () => {
    const pepBooks = books.filter(b => b.edition.startsWith('人教版'))
    const readers = pepBooks.map(b => b.textbook.officialUrl)
    const alternateIds = pepBooks.map(b => {
      const href = new URL(b.textbook.smartEduUrl!)
      expect(href.origin + href.pathname).toBe('https://basic.smartedu.cn/tchMaterial/detail')
      const id = href.searchParams.get('contentId')
      expect(id).toMatch(/^[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}$/)
      return id
    })
    for (const url of readers) expect(url).toMatch(/^https:\/\/book\.pep\.com\.cn\/\d+\/mobile\/index\.html$/)
    expect(new Set(readers).size).toBe(pepBooks.length)
    expect(new Set(alternateIds).size).toBe(pepBooks.length)
  })
  it('目录、引用和题库字段有效', () => {
    expect(validateCurriculum(books)).toEqual([])
    for (const book of books) if (book.textbook.localPdf) expect(existsSync(join('public', book.textbook.localPdf))).toBe(true)
  })
  it('包含本版要求的 11 册', () => {
    expect(books.filter(b => b.edition === '人教版（2011 课标体系）').map(b => b.id)).toEqual([
      'math-7a','math-7b','math-8a','math-8b','math-9a','math-9b','physics-8a','physics-8b','physics-9','chemistry-9a','chemistry-9b',
    ])
  })
  it('检出重复章 ID、错误动画和不完整习题', () => {
    const book = structuredClone(books[0])
    book.chapters[1].id = book.chapters[0].id
    const section = book.chapters[0].sections[0]
    section.animationIds.push('missing-animation')
    const q: Exercise = { id:'test-q', type:'choice', difficulty:'easy', featured:true, prompt:'计算 1+1。', options:['1','2'], answer:'2', steps:['相加得到 2。'], tags:['加法'] }
    section.exercises.push(q, { ...q, difficulty:'invalid' as Difficulty, steps:[] })
    const errors = validateCurriculum([book]).join(' ')
    expect(errors).toContain('未知动画 ID')
    expect(errors).toContain('习题难度或必填字段')
    expect(errors).toContain('book/math-7a/ch-1 ID')
    expect(errors).toContain('exercise/test-q ID')
  })
})
