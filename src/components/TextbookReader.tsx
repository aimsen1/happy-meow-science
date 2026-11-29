import { BookOpen } from 'lucide-react'
import type { Book } from '../types/curriculum'
import { subjects } from '../data/subjects'
import { Dialog } from './Dialog'

export function TextbookReader({ book, close }: { book: Book; close: () => void }) {
  const name = subjects.find(s => s.id === book.subject)!.name + ' · ' + book.title
  const pdf = book.textbook.localPdf && import.meta.env.BASE_URL + book.textbook.localPdf
  return <Dialog title={name + '电子课本'} close={close}>
    <p className="muted">{book.edition}</p>
    {pdf ? <><iframe title={name + ' PDF'} src={pdf}/><a className="text-link" href={pdf} target="_blank" rel="noreferrer">在新窗口打开 PDF</a></>
      : <div className="pdf-note"><BookOpen/><h3>在线阅读电子教材</h3><p>在人民教育出版社平台选择“初中”、学科和分册，核对教材版本后阅读。</p>
        <details><summary>如何配置本地 PDF</summary><p>将本册文件保存为 <code>public/textbooks/{book.id}.pdf</code>，在 <code>src/data/books.ts</code> 对应的 pepBook 调用末尾添加参数 <code>'textbooks/{book.id}.pdf'</code>，重新构建后即可在这里预览。</p></details></div>}
    <a className="btn-fill" href={book.textbook.officialUrl} target="_blank" rel="noreferrer">打开人教社电子教材平台</a>
  </Dialog>
}
