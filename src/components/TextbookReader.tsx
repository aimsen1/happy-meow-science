import { BookOpen } from 'lucide-react'
import type { Book } from '../types/curriculum'
import { subjects } from '../data/subjects'
import { Dialog } from './Dialog'

export function TextbookReader({ book, close }: { book: Book; close: () => void }) {
  const subjectName = subjects.find(s => s.id === book.subject)!.name
  const name = subjectName + ' · ' + book.title
  const publisherCatalog = 'https://jc.pep.com.cn/?' + new URLSearchParams({ filed: '初中', subject: subjectName })
  const pdf = book.textbook.localPdf && import.meta.env.BASE_URL + book.textbook.localPdf
  return <Dialog title={name + '电子课本'} close={close}>
    <p className="muted">电子课本 · {book.textbook.edition}　｜　站内目录 · {book.edition}</p>
    {book.textbook.edition === '2022 课标修订本' && <p className="muted">两版的课题顺序或课名可能有调整。在电子课本目录中可按课题名称查找。</p>}
    {pdf ? <><iframe title={name + ' PDF'} src={pdf}/><a className="text-link" href={pdf} target="_blank" rel="noreferrer">在新窗口打开 PDF</a></>
      : <div className="pdf-note"><BookOpen/><h3>在线阅读《{name}》</h3>
        <p>若直链显示 403，请进入<a className="text-link" href={publisherCatalog} target="_blank" rel="noopener">人教社{subjectName}书目</a>，选择{book.title.slice(0, 3)}，再点击《{name}》的“在线阅读”。</p>
        <details><summary>如何配置本地 PDF</summary><p>将本册文件保存为 <code>public/textbooks/{book.id}.pdf</code>，在 <code>src/data/books.ts</code> 对应的 pepBook 调用末尾添加参数 <code>'textbooks/{book.id}.pdf'</code>，重新构建后即可在这里预览。</p></details></div>}
    <div className="volume-actions">
      <a className="btn-fill" href={book.textbook.officialUrl} target="_blank" rel="noopener">人教社阅读本册</a>
      {book.textbook.smartEduUrl && <a className="btn-outline" href={book.textbook.smartEduUrl} target="_blank" rel="noopener">智慧教育平台阅读本册</a>}
    </div>
  </Dialog>
}
