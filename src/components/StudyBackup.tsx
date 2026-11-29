import { useRef, useState, type ChangeEvent } from 'react'
import { Download, Upload } from 'lucide-react'
import { exportStudy, importStudy } from '../lib/study'

export function StudyBackup() {
  const file = useRef<HTMLInputElement>(null)
  const [message, setMessage] = useState('')
  function download() {
    const url = URL.createObjectURL(new Blob([exportStudy()], { type: 'application/json' }))
    const link = document.createElement('a')
    link.href = url
    link.download = '快乐喵-学习记录.json'
    document.body.appendChild(link)
    link.click(); link.remove()
    window.setTimeout(() => URL.revokeObjectURL(url), 1000)
  }
  async function upload(event: ChangeEvent<HTMLInputElement>) {
    const selected = event.target.files?.[0]
    event.target.value = ''
    if (!selected) return
    try {
      importStudy(await selected.text())
      setMessage('备份已合并，重复记录已去重。')
    } catch (error) {
      const reason = error instanceof SyntaxError ? '文件不是有效的 JSON。' : error instanceof Error ? error.message : '无法读取文件。'
      setMessage('导入失败：' + reason)
    }
  }
  return <div className="backup"><div className="volume-actions">
    <button className="btn-outline" onClick={download}><Download size={16}/>导出学习记录</button>
    <button className="btn-outline" onClick={() => file.current?.click()}><Upload size={16}/>合并导入 JSON</button>
    <input ref={file} hidden type="file" aria-label="学习记录备份文件" accept=".json,application/json" onChange={upload}/>
  </div><span role="status">{message}</span></div>
}
