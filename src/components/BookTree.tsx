import { Link } from 'react-router-dom'
import type { Book } from '../types/curriculum'
import { catalog, chapterPath } from '../lib/catalog'

export function BookTree({ book, completed, current, onFollow }: { book: Book; completed: string[]; current?: string; onFollow?: () => void }) {
  return <ul className="book-tree">{book.chapters.map(chapter => <li key={chapter.id}>
    <Link className="tree-chapter" to={chapterPath(book, chapter)} onClick={onFollow}>第 {chapter.number} {book.subject === 'chemistry' ? '单元' : '章'}　{chapter.title}</Link>
    <ul>{catalog.filter(row => row.book === book && row.chapter === chapter).map(row => <li key={row.path}><Link className="tree-section" to={row.path}
      aria-current={row.path === current ? 'page' : undefined} onClick={onFollow}><span>{row.number}　{row.section.title}</span>
      <small>{row.section.knowledge.length} 个知识点 · {row.section.exercises.length} 道题 · {completed.includes(row.path) ? '已学完' : '待学习'}</small></Link></li>)}</ul>
  </li>)}</ul>
}
