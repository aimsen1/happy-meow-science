import type { Book, Chapter, Grade, SubjectId } from '../types/curriculum'
import { math7a, math7b, math8a, math8b, math9a, math9b } from './math/outline'
import { physics8a, physics8b, physics9 } from './physics/outline'
import { chemistry9a, chemistry9b } from './chemistry/outline'
import { reviewSets as mathReview } from './math/reviewSets'
import { reviewSets as physicsReview } from './physics/reviewSets'
import { reviewSets as chemistryReview } from './chemistry/reviewSets'
import { quantitativePractice } from './quantitativePractice'
import { addPracticeSets, type PracticeSets } from './practiceSets'
import { addVisualTeaching } from './visualTeaching'

const revisedEdition = '2022 课标修订本'

function reader(pepId: string, smartEduId: string, edition = revisedEdition): Book['textbook'] {
  return {
    edition,
    officialUrl: 'https://book.pep.com.cn/' + pepId + '/mobile/index.html',
    smartEduUrl: 'https://basic.smartedu.cn/tchMaterial/detail?contentType=assets_document&contentId=' + smartEduId + '&catalogType=tchMaterial&subCatalog=tchMaterial',
  }
}

function pepBook(id: string, subject: SubjectId, grade: Grade, title: string, chapters: Chapter[], textbook: Book['textbook'], localPdf?: string): Book {
  return { id, subject, grade, title, chapters, edition: '人教版（2011 课标体系）',
    textbook: { ...textbook, localPdf } }
}

// Optional final argument is a path relative to public/, e.g. 'textbooks/math-7a.pdf'.
export const books: Book[] = [
  pepBook('math-7a', 'math', 7, '七年级上册', math7a, reader('1321001101241', '540ac93d-67fc-4353-9e49-1ef20d02b5a4')),
  pepBook('math-7b', 'math', 7, '七年级下册', math7b, reader('1321001102241', '81d65033-4cb1-4cf0-ae27-8c367c537c30')),
  pepBook('math-8a', 'math', 8, '八年级上册', math8a, reader('1321001201251', '81264e9e-22bc-4289-8389-13b40433b5ba')),
  pepBook('math-8b', 'math', 8, '八年级下册', math8b, reader('1321001202251', 'e91a6f80-2a9a-4452-a47e-b9ec164156ff')),
  pepBook('math-9a', 'math', 9, '九年级上册', math9a, reader('1321001301261', '937a48c1-de81-4cc6-91b2-617cd859de4b')),
  pepBook('math-9b', 'math', 9, '九年级下册', math9b, reader('1321001302141', 'ab188631-292c-455e-8082-e09a0ab4001c', '2011 课标体系')),
  pepBook('physics-8a', 'physics', 8, '八年级上册', physics8a, reader('1341001201241', 'e5618f17-c06e-4c4c-944e-0ee8ced25391')),
  pepBook('physics-8b', 'physics', 8, '八年级下册', physics8b, reader('1341001202241', 'aec6de38-33d2-417a-bbdb-e39154a046a9')),
  pepBook('physics-9', 'physics', 9, '九年级全一册', physics9, reader('1341001303251', 'ed5f6a59-0cc5-47e9-adc3-0033711700ea')),
  pepBook('chemistry-9a', 'chemistry', 9, '九年级上册', chemistry9a, reader('1342001301241', '8c419b19-b3a9-4dbf-a8b4-546b7d337528')),
  pepBook('chemistry-9b', 'chemistry', 9, '九年级下册', chemistry9b, reader('1342001302241', '1998204c-f017-4f49-9000-0ba0b93d2a4d')),
]

const chapterReview: Record<SubjectId, PracticeSets> = { math:mathReview, physics:physicsReview, chemistry:chemistryReview }
for (const book of books) {
  addPracticeSets(book, chapterReview[book.subject], 'review')
  addPracticeSets(book, quantitativePractice[book.subject], 'applied')
}
addVisualTeaching(books)
