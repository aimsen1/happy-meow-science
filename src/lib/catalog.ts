import { examplePrompts } from '../data/examplePrompts'
import { chapterChecks } from '../data/chapterChecks'
import { essentials } from '../data/essentials'
import { mathNotes } from '../data/math/notes'
import { physicsNotes } from '../data/physics/notebook'
import { readingFor } from '../data/chemistry/atlas'
import { books } from '../data/books'
import { subjects } from '../data/subjects'
import type { Book, Chapter, Section } from '../types/curriculum'

export const bookPath = (book: Book) => '/subject/' + book.subject + '/book/' + book.id
export const chapterPath = (book: Book, chapter: Chapter) => bookPath(book) + '/chapter/' + chapter.id
export const sectionPath = (book: Book, chapter: Chapter, section: Section) => chapterPath(book, chapter) + '?section=' + section.id
const comparisonText = (section: Section) => section.conceptComparisons?.flatMap(({ title, criterion, sides, check }) => [
  title, criterion, ...sides.flatMap(side => [side.label, side.explanation, side.example]), check.question, check.answer,
]).join(' ') ?? ''

export const catalog = books.flatMap(book => book.chapters.flatMap(chapter => chapter.sections.map((section, index) => {
  const subjectName = subjects.find(subject => subject.id === book.subject)!.name
  const label = subjectName + ' · ' + book.title + ' · ' + chapter.title
  const reading = section.chemistryCase && readingFor(chapter.number, section.id)
  const physics = book.subject==='physics' && physicsNotes[chapter.number+'.'+(index+1)]
  const math = book.subject==='math' && mathNotes[chapter.number+'.'+(index+1)]
  const readingText = math ? [math.question,math.hint,math.answer,...math.points.flat()].join(' ') : physics ? [physics.question,physics.answer,...physics.points.flat()].join(' ') : reading ? [reading.cue, reading.answer, reading.summary, reading.extend,
    ...reading.groups.flatMap(g => [g.title, ...g.points.flat()])].join(' ') : ''
  const brief=essentials[book.subject][chapter.number+'.'+(index+1)]
  const check=chapterChecks[book.subject].find(([number])=>number===chapter.number+'.'+(index+1))
  const prompt=examplePrompts[book.subject][chapter.number+'.'+(index+1)]
  const content = [prompt ?? '',check?.[1] ?? '',check?.[3] ?? '',...(brief?.flat()??[]),readingText, section.title, chapter.title, subjectName, book.title, section.lessonMap?.takeaway ?? '', ...(section.lessonMap?.nodes.flat() ?? []),
    section.conceptNote?.question ?? '', section.conceptNote?.answer ?? '',
    comparisonText(section),
    ...(section.chemistryCase ? [section.chemistryCase.title, section.chemistryCase.prompt,
      section.chemistryCase.reasoning, section.chemistryCase.transfer] : []),
    section.visualExample?.prompt ?? '', section.visualExample?.evidence?.caption ?? '',
    ...section.knowledge.flatMap(k => [k.title, k.explanation, k.tip ?? '', ...(k.details ?? []), k.figure?.caption ?? '']),
    ...section.pitfalls.flatMap(p => [p.cause, p.guide, p.example]), ...section.examPoints.map(p => p.title), ...section.exercises.flatMap(q => q.tags)].join(' ')
  return { book, chapter, section, essentials:brief, check, prompt, readingText, number: chapter.number + '.' + (index + 1), label, path: sectionPath(book, chapter, section), content }
})))

export function normalizeSearch(text: string) {
  return text.normalize('NFKC').toLowerCase().replaceAll('图像', '图象')
}
export function searchCatalog(query: string) {
  const terms = normalizeSearch(query).trim().split(/\s+/).filter(Boolean)
  if (!terms.length) return []
  return catalog.filter(row => terms.every(term => normalizeSearch(row.content).includes(term)))
    .sort((a, b) => Number(normalizeSearch(b.section.title).includes(terms[0])) - Number(normalizeSearch(a.section.title).includes(terms[0])))
    .map(row => {
      const matches = (text: string) => terms.some(term => normalizeSearch(text).includes(term))
      const section = row.section
      let path = row.path
      const comparisons = normalizeSearch(comparisonText(section))
      if (!terms.every(term => normalizeSearch(row.readingText).includes(term)) && !matches(section.title) && !matches(row.chapter.title) && !terms.every(term => comparisons.includes(term))) {
        if (section.pitfalls.some(p => matches(p.cause + p.guide + p.example))) path += '&tab=pitfalls'
        else if (section.examPoints.some(p => matches(p.title))) path += '&tab=exams'
        else if (section.exercises.some(q => q.tags.some(matches)) && !section.knowledge.some(k => matches([k.title,k.explanation,...(k.details ?? [])].join(' ')))) path += '&tab=practice'
      }
      return { ...row, path }
    })
}
