import type { Book } from '../types/curriculum'
import { animationTopics } from '../data/animationTopics'

/** Return all errors with their locations so editors can fix a whole import in one pass. */
export function validateCurriculum(books: Book[]): string[] {
  const errors: string[] = []
  const seen = new Set<string>()
  const nonempty = (value: unknown) => typeof value === 'string' && !!value.trim()
  const textList = (value: unknown) => Array.isArray(value) && value.length > 0 && value.every(nonempty)
  function id(scope: string, value: string) {
    const path = scope + '/' + value
    if (!nonempty(value) || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value) || seen.has(path)) errors.push(path + ' ID 缺失、格式错误或重复')
    seen.add(path)
    return path
  }
  for (const b of books) {
    const bp = id('book', b.id)
    if (!nonempty(b.title) || !nonempty(b.edition) || ![7,8,9].includes(b.grade) || !['math','physics','chemistry'].includes(b.subject) || !b.chapters.length) errors.push(bp + ' 分册字段不完整')
    if (!/^https:\/\//.test(b.textbook.officialUrl)) errors.push(bp + ' 官方链接无效')
    if (b.textbook.localPdf && !/^textbooks\/[\w.-]+\.pdf$/i.test(b.textbook.localPdf)) errors.push(bp + ' PDF 路径无效')
    for (const ch of b.chapters) {
      const cp = id(bp, ch.id)
      if (!nonempty(ch.title) || !Number.isInteger(ch.number) || ch.number < 1 || !ch.sections.length) errors.push(cp + ' 章字段不完整')
      for (const s of ch.sections) {
        const sp = id(cp, s.id)
        if (!nonempty(s.title)) errors.push(sp + ' 缺少小节名称')
        if (s.animationIds.some(a => !Object.hasOwn(animationTopics, a))) errors.push(sp + ' 未知动画 ID')
        if (s.knowledge.some(k => !nonempty(k.title) || !nonempty(k.explanation)
          || (k.details !== undefined && !textList(k.details))
          || (k.figure && ![k.figure.id,k.figure.caption].every(nonempty)))) errors.push(sp + ' 知识点不完整')
        if (s.knowledgeCheck && ![s.knowledgeCheck.question,s.knowledgeCheck.answer].every(nonempty)) {
          errors.push(sp + ' 知识自检不完整')
        }
        if (s.examPoints.some(p => !nonempty(p.title) || ![1,2,3,4,5].includes(p.frequency) || !nonempty(p.method))) errors.push(sp + ' 考点不完整')
        if (s.pitfalls.some(p => ![p.cause,p.guide,p.example].every(nonempty))) errors.push(sp + ' 易错题型不完整')
        for (const q of s.exercises) {
          id('exercise', q.id)
          if (!['easy','medium','hard'].includes(q.difficulty) || !['choice','fill','solution'].includes(q.type)
            || !nonempty(q.prompt) || !nonempty(q.answer) || !textList(q.steps) || !textList(q.tags)
            || typeof q.featured !== 'boolean' || (q.type === 'choice' && (!textList(q.options) || q.options!.length < 2))) {
            errors.push(sp + '/' + q.id + ' 习题难度或必填字段无效')
          }
          if (q.correctOption !== undefined && (q.type !== 'choice' || !Number.isInteger(q.correctOption)
            || q.correctOption < 0 || q.correctOption >= (q.options?.length ?? 0))) {
            errors.push(sp + '/' + q.id + ' 正确选项索引无效')
          }
        }
      }
    }
  }
  return errors
}
