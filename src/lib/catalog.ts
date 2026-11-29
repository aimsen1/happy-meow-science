import { books } from '../data/books'
import { subjects } from '../data/subjects'
import type { Book, Chapter, Section } from '../types/curriculum'

export const bookPath = (book: Book) => '/subject/' + book.subject + '/book/' + book.id
export const chapterPath = (book: Book, chapter: Chapter) => bookPath(book) + '/chapter/' + chapter.id
export const sectionPath = (book: Book, chapter: Chapter, section: Section) => chapterPath(book, chapter) + '?section=' + section.id

export const catalog = books.flatMap(book => book.chapters.flatMap(chapter => chapter.sections.map((section, index) => {
  const subjectName = subjects.find(subject => subject.id === book.subject)!.name
  const label = subjectName + ' · ' + book.title + ' · ' + chapter.title
  const content = [section.title, chapter.title, subjectName, book.title, ...section.knowledge.flatMap(k => [k.title, k.explanation, k.tip ?? '']),
    ...section.pitfalls.flatMap(p => [p.cause, p.guide, p.example]), ...section.exercises.flatMap(q => q.tags)].join(' ')
  return { book, chapter, section, number: chapter.number + '.' + (index + 1), label, path: sectionPath(book, chapter, section), content }
})))

function normalize(text: string) {
  return text.normalize('NFKC').toLowerCase().replaceAll('图像', '图象')
}
export function searchCatalog(query: string) {
  const terms = normalize(query).trim().split(/\s+/).filter(Boolean)
  if (!terms.length) return []
  return catalog.filter(row => terms.every(term => normalize(row.content).includes(term)))
    .sort((a, b) => Number(normalize(b.section.title).includes(terms[0])) - Number(normalize(a.section.title).includes(terms[0])))
}
