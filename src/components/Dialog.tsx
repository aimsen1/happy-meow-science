import { useEffect, useId, useRef, type ReactNode } from 'react'
import { X } from 'lucide-react'

export function Dialog({ title, children, close, drawer = false, wide = false }: { title: string; children: ReactNode; close: () => void; drawer?: boolean; wide?: boolean }) {
  const ref = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  useEffect(() => {
    const dialog = ref.current!
    dialog.showModal()
    return () => dialog.close()
  }, [])
  return <dialog ref={ref} className={'catalog-dialog' + (drawer ? ' directory-drawer' : '') + (wide?' catalog-dialog-wide':'')} aria-labelledby={titleId}
    onCancel={event => { event.preventDefault(); close() }}
    onClick={event => { if (event.target === ref.current) close() }}>
    <div className="dialog-inner"><div className="section-heading"><h2 id={titleId}>{title}</h2>
      <button className="icon-button" onClick={close} aria-label="关闭弹窗"><X/></button></div>{children}</div>
  </dialog>
}
