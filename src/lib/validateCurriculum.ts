import type { Book, ExerciseEvidence } from '../types/curriculum'
import { animationTopics } from '../data/animationTopics'

function validEvidence(evidence: ExerciseEvidence): boolean {
  if (!evidence.caption.trim()) return false
  if (evidence.kind === 'table') {
    return evidence.headers.length > 1 && evidence.headers.every(cell => cell.trim())
      && evidence.rows.length > 0 && evidence.rows.every(row =>
        row.length === evidence.headers.length && row.every(cell => cell.trim()))
  }
  if (evidence.kind === 'ruler') {
    const { start, end, majorFrom, majorTo } = evidence
    return Number.isInteger(majorFrom) && Number.isInteger(majorTo)
      && majorFrom >= 0 && majorTo-majorFrom <= 20 && majorFrom <= start && start < end && end <= majorTo
  }
  if (evidence.kind === 'diagram') {
    return evidence.marks.length > 1 && evidence.marks.every(mark=>mark.type==='path'
      ? /^M[\d\s.,+\-A-Za-z]+$/.test(mark.d)
      : Number.isFinite(mark.x) && Number.isFinite(mark.y) && (mark.type==='text' ? !!mark.label.trim() : mark.r>0))
  }
  if (evidence.kind === 'bars') {
    const { bars,ticks,unit }=evidence
    return !!unit.trim() && ticks[0]===0 && ticks.length>=2
      && ticks.every((tick,i)=>Number.isFinite(tick)&&(i===0||tick>ticks[i-1]))
      && bars.length>=2 && new Set(bars.map(([label])=>label)).size===bars.length
      && bars.every(([label,value])=>label.trim()&&value>=0&&value<=ticks.at(-1)!)
  }
  const { x, y, xTicks, yTicks, series } = evidence
  const validTicks = (ticks: number[]) => ticks.length >= 2
    && ticks.every((value,i) => Number.isFinite(value) && (i === 0 || value > ticks[i-1]))
  const inRange = (value: number, ticks: number[]) => value >= ticks[0] && value <= ticks.at(-1)!
  return !!x.trim() && !!y.trim() && validTicks(xTicks) && validTicks(yTicks)
    && (evidence.axes!=='cartesian'||(inRange(0,xTicks)&&inRange(0,yTicks)))
    && series.length >= 1 && series.length <= 2 && new Set(series.map(s => s.label)).size === series.length
    && series.every(s => s.label.trim() && s.points.length >= 2
      && s.points.every(([px,py],i) => inRange(px,xTicks) && inRange(py,yTicks) && (i === 0 || px >= s.points[i-1][0])))
}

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
        for (const comparison of s.conceptComparisons ?? []) {
          const {title,criterion,sides,check}=comparison
          if (![title,criterion,check.question,check.answer].every(nonempty) || sides.length!==2 ||
              sides[0].label===sides[1].label || sides.some(side=>![side.label,side.explanation,side.example].every(nonempty))) {
            errors.push(sp + ' 易混概念对照不完整')
          }
        }
        for (const example of [s.workedExample,s.followUpExample,s.visualExample]) {
          if (example && (![example.prompt,example.strategy,example.answer].every(nonempty)
            || !textList(example.steps) || example.steps.length < 2)) errors.push(sp + ' 跟做例题不完整')
          if (example?.evidence && !validEvidence(example.evidence)) errors.push(sp + ' 例题图表数据无效')
        }
        if (s.visualExample && !s.visualExample.evidence) errors.push(sp + ' 图解例题缺少图表')
        if (s.lessonMap) {
          const { kind,takeaway,nodes,figure } = s.lessonMap
          if (!['compare','process','model'].includes(kind) || !nonempty(takeaway)
            || nodes.length < 2 || nodes.length > 3 || nodes.some(node=>!node.every(nonempty))
            || !figure || ![figure.id,figure.caption].every(nonempty)) errors.push(sp + ' 重点图解不完整')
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
          if (q.evidence && !validEvidence(q.evidence)) errors.push(sp + '/' + q.id + ' 题目图表数据无效')
        }
      }
    }
  }
  return errors
}
