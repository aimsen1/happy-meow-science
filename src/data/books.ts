import type { Book, Chapter, Grade, SubjectId } from '../types/curriculum'
import { math7a, math7b, math8a, math8b, math9a, math9b } from './math/outline'
import { physics8a, physics8b, physics9 } from './physics/outline'
import { chemistry9a, chemistry9b } from './chemistry/outline'

function pepBook(id: string, subject: SubjectId, grade: Grade, title: string, chapters: Chapter[], localPdf?: string): Book {
  return { id, subject, grade, title, chapters, edition: '人教版（2011 课标体系）',
    textbook: { officialUrl: 'https://jc.pep.com.cn/', localPdf } }
}

// Optional final argument is a path relative to public/, e.g. 'textbooks/math-7a.pdf'.
export const books: Book[] = [
  pepBook('math-7a', 'math', 7, '七年级上册', math7a),
  pepBook('math-7b', 'math', 7, '七年级下册', math7b),
  pepBook('math-8a', 'math', 8, '八年级上册', math8a),
  pepBook('math-8b', 'math', 8, '八年级下册', math8b),
  pepBook('math-9a', 'math', 9, '九年级上册', math9a),
  pepBook('math-9b', 'math', 9, '九年级下册', math9b),
  pepBook('physics-8a', 'physics', 8, '八年级上册', physics8a),
  pepBook('physics-8b', 'physics', 8, '八年级下册', physics8b),
  pepBook('physics-9', 'physics', 9, '九年级全一册', physics9),
  pepBook('chemistry-9a', 'chemistry', 9, '九年级上册', chemistry9a),
  pepBook('chemistry-9b', 'chemistry', 9, '九年级下册', chemistry9b),
]
